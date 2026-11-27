package mx.cienmexicanos.game.domain;

/** Spec 012 (AC-146, AC-147): tema visual de la sala; lo aplican la TV, el presentador y los jugadores. */
public enum Theme {
    /** Noche de cempasúchil (por defecto). */
    CEMPASUCHIL,
    /** Atardecer de feria. */
    FERIA,
    /** Terracota y talavera. */
    TALAVERA,
    /** Mercado de día (claro). */
    MERCADO,
    /** Modo oscuro (negro total). */
    OSCURO;

    public static final Theme DEFAULT = CEMPASUCHIL;
}
