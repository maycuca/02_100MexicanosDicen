package mx.cienmexicanos.acceptance;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

/** Spec 011 US-40 — Reiniciar el cara a cara (AC-136). T1621. */
@Tag("acceptance")
@DisplayName("Aceptación 011 · Reiniciar cara a cara")
class ResetFaceOffAcceptanceTest extends AcceptanceTestBase {

    @Test
    @DisplayName("AC-136 · AC-137 reiniciar publica FACE_OFF_RESET, borra el buzzer, conserva la pregunta y permite volver a presionar")
    void resetsAndAllowsBuzzAgain() {
        Game g = lobbyWithTwoPlayers(3, 1000, 30, true);
        try (Watch w = watch(g)) {
            Resp started = expectStatus(start(g), 200);
            String question = started.read("$.round.question");
            buzzBy(g, "A");
            // AC-137: el buzzer arranca el temporizador
            assertThat((Boolean) expectStatus(getRoom(g.code()), 200).read("$.round.timerRunning")).isTrue();
            int mark = w.mark();

            Resp reset = expectStatus(resetFaceOff(g), 200);
            w.awaitEvent(mark, "FACE_OFF_RESET", TIMEOUT);
            assertThat(reset.roomStatus()).isEqualTo("FACE_OFF");
            assertThat((Object) reset.readOrNull("$.round.faceOff.buzzWinner")).as("sin buzzer").isNull();
            assertThat((Object) reset.readOrNull("$.round.activeTeam")).isNull();
            assertThat((String) reset.read("$.round.question")).isEqualTo(question);
            assertThat((Boolean) reset.read("$.round.timerRunning")).as("AC-137: detenido hasta el siguiente buzzer").isFalse();
            assertThat((Object) expectStatus(getRoom(g.code()), 200).readOrNull("$.round.faceOff.buzzWinner")).isNull();

            buzzBy(g, "B");
            assertThat((Object) expectStatus(getRoom(g.code()), 200).readOrNull("$.round.activeTeam")).isEqualTo("B");
        }
    }

    @Test
    @DisplayName("AC-136 409 INVALID_STATE en LOBBY, tras revelar y en PLAYING; 401 sin token y 403 con token ajeno")
    void errors() {
        Game g = lobbyWithTwoPlayers(3, 1000);
        String path = "/api/rooms/" + g.code() + "/rounds/current/face-off/reset";
        expectProblem(resetFaceOff(g), 409, "INVALID_STATE");
        expectStatus(start(g), 200);
        expectProblem(post(path, null), 401, "UNAUTHORIZED");
        expectProblem(post(path, null, presenter("otro")), 403, "FORBIDDEN");
        buzzBy(g, "A");
        expectStatus(reveal(g, slotAt(g, 2).answerId()), 200);
        expectProblem(resetFaceOff(g), 409, "INVALID_STATE");
        expectStatus(reveal(g, slotAt(g, 1).answerId()), 200); // B gana el control → PLAYING
        expectProblem(resetFaceOff(g), 409, "INVALID_STATE");
    }
}
