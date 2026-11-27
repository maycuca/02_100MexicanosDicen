package mx.cienmexicanos.game.domain;

import static mx.cienmexicanos.game.domain.Fixtures.T0;
import static mx.cienmexicanos.game.domain.Fixtures.currentAnswer;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

/** Spec 011 (T1621): reiniciar el cara a cara de la ronda (AC-136). */
class ResetFaceOffTest {

    static void assertError(ErrorCode code, Runnable action) {
        assertThatThrownBy(action::run)
                .isInstanceOfSatisfying(GameException.class, e -> assertThat(e.code()).isEqualTo(code));
    }

    @Test
    @DisplayName("AC-136 borra el buzzer y el turno, conserva pregunta y designados y publica FACE_OFF_RESET")
    void resetsFaceOffKeepingQuestion() {
        Room room = Fixtures.faceOff();
        Round before = room.currentRound().orElseThrow();
        room.buzz(before.faceOff().playerA(), T0);
        room.controlTimer(TimerAction.START, T0);
        room.drainEvents();
        long version = room.version();

        room.resetFaceOff();

        Round after = room.currentRound().orElseThrow();
        assertThat(after.question()).isEqualTo(before.question());
        assertThat(after.number()).isEqualTo(before.number());
        assertThat(after.multiplier()).isEqualTo(before.multiplier());
        assertThat(after.faceOff().playerA()).isEqualTo(before.faceOff().playerA());
        assertThat(after.faceOff().playerB()).isEqualTo(before.faceOff().playerB());
        assertThat(after.faceOff().buzzWinner()).as("sin buzzer").isEmpty();
        assertThat(after.faceOff().firstTeam()).isEmpty();
        assertThat(after.faceOff().attempt()).isZero();
        assertThat(after.activeTeam()).isEmpty();
        assertThat(after.timerRunning()).isFalse();
        assertThat(after.timerRemainingMs()).isEqualTo(room.turnSeconds() * 1000L);
        assertThat(after.slots()).noneMatch(Slot::revealed);
        assertThat(room.status()).isEqualTo(RoomStatus.FACE_OFF);
        assertThat(room.version()).isEqualTo(version + 1);
        assertThat(room.drainEvents()).extracting(DomainEvent::type).containsExactly(GameEventType.FACE_OFF_RESET);
        assertThat(room.questionIdsToAvoid()).as("no descarta la pregunta").containsExactlyInAnyOrder(1L, 2L, 3L, 4L, 5L);
    }

    @Test
    @DisplayName("AC-136 tras reiniciar, los designados vuelven a presionar el buzzer y gana el primero (AC-14)")
    void buzzAgainAfterReset() {
        Room room = Fixtures.faceOff();
        FaceOff fo = room.currentRound().orElseThrow().faceOff();
        room.buzz(fo.playerA(), T0);
        room.resetFaceOff();

        assertThat(room.buzz(fo.playerB(), T0)).isTrue();
        assertThat(room.buzz(fo.playerA(), T0)).as("el segundo buzz se ignora").isFalse();
        assertThat(room.currentRound().orElseThrow().faceOff().buzzWinner()).contains(fo.playerB());
    }

    @Test
    @DisplayName("AC-136 errores: fuera de FACE_OFF o con respuesta revelada → INVALID_STATE sin cambiar la sala")
    void errors() {
        assertError(ErrorCode.INVALID_STATE, () -> Fixtures.lobby(5, 300).resetFaceOff());
        assertError(ErrorCode.INVALID_STATE, () -> Fixtures.playing(TeamId.A).resetFaceOff());

        Room revealed = Fixtures.faceOff();
        revealed.buzz(revealed.currentRound().orElseThrow().faceOff().playerA(), T0);
        revealed.reveal(currentAnswer(revealed, 2), T0);
        long version = revealed.version();
        assertError(ErrorCode.INVALID_STATE, revealed::resetFaceOff);
        assertThat(revealed.version()).isEqualTo(version);
    }
}
