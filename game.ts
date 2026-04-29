const enum CardValue {
    ACE = 1,
    TWO = 2,
    THREE = 3,
    FOUR = 4,
    FIVE = 5,
    SIX = 6,
    SEVEN = 7,
    EIGHT = 8,
    NINE = 9,
    TEN = 10,
    JACK = 11,
    QUEEN = 12,
    KING = 13,
}

const enum OriginDeck {
    DECK_ONE,
    DECK_TWO,
}

const enum Suit {
    CLUB = 0,
    DIAMOND = 1,
    SPADE = 2,
    HEART = 3,
}

const enum CardColor {
    BLACK = 0,
    RED = 1,
}

const enum CardStackType {
    X0 = "x0",
    X1 = "x1",
    X2 = "x2",
    X3 = "x3",
    X4 = "x4",
    X5 = "x5",
}

enum HandCardState {
    NORMAL,
    FRESHLY_DRAWN,
}

enum BoardCardState {
    FIRMLY_ON_BOARD,
    FRESHLY_PLAYED,
    FRESHLY_PLAYED_BY_LAST_PLAYER,
}

enum CompleteTurnResult {
    SUCCESS,
    SUCCESS_BUT_NEEDS_CARDS,
    SUCCESS_WITH_HAND_EMPTIED,
    SUCCESS_AS_VICTOR,
    FAILURE,
}

enum GameEventType {
    PLAYER_ACTION,
    MAYBE_COMPLETE_TURN,
    ADVANCE_TURN,
}

type BoardLocation = {
    top: number;
    left: number;
};

type BoardEvent = {
    _str: CardStack[];
    _sta: CardStack[];
};

function _q7(card1: Card, card2: Card): boolean {
    return card1.value === card2.value && card1.suit === card2.suit;
}

function _q8(card1: Card, card2: Card): CardStackType {
    if (_q7(card1, card2)) {
        return CardStackType.X2;
    }

    if (card1.value === card2.value) {
        return CardStackType.X3;
    }

    if (card2.value === _q3(card1.value)) {
        if (card1.suit === card2.suit) {
            return CardStackType.X4;
        } else if (card1.color !== card2.color) {
            return CardStackType.X5;
        }
    }
    return CardStackType.X1;
}

function _q9(cards: Card[]): CardStackType {
    if (cards.length <= 1) {
        return CardStackType.X0;
    }

    const _p = _q8(cards[0], cards[1]);

    if (_p === CardStackType.X1) {
        return CardStackType.X1;
    }

    if (_p === CardStackType.X2) {
        return CardStackType.X2;
    }

    if (cards.length === 2) {
        return CardStackType.X0;
    }

    if (_p === CardStackType.X3) {
        if (_q0(cards)) {
            return CardStackType.X2;
        }
    }

    if (!_q1(cards, _p)) {
        return CardStackType.X1;
    }

    return _p;
}

function _vs(val: CardValue): string {
    switch (val) {
        case CardValue.ACE:
            return "A";
        case CardValue.TWO:
            return "2";
        case CardValue.THREE:
            return "3";
        case CardValue.FOUR:
            return "4";
        case CardValue.FIVE:
            return "5";
        case CardValue.SIX:
            return "6";
        case CardValue.SEVEN:
            return "7";
        case CardValue.EIGHT:
            return "8";
        case CardValue.NINE:
            return "9";
        case CardValue.TEN:
            return "10";
        case CardValue.JACK:
            return "J";
        case CardValue.QUEEN:
            return "Q";
        case CardValue.KING:
            return "K";
    }
}

function _vf(label: string): CardValue {
    if (label === "10") {
        throw new Error("use T for ten");
    }

    switch (label) {
        case "A":
            return CardValue.ACE;
        case "2":
            return CardValue.TWO;
        case "3":
            return CardValue.THREE;
        case "4":
            return CardValue.FOUR;
        case "5":
            return CardValue.FIVE;
        case "6":
            return CardValue.SIX;
        case "7":
            return CardValue.SEVEN;
        case "8":
            return CardValue.EIGHT;
        case "9":
            return CardValue.NINE;
        case "T":
            return CardValue.TEN;
        case "J":
            return CardValue.JACK;
        case "Q":
            return CardValue.QUEEN;
        case "K":
            return CardValue.KING;
    }
    throw new Error("Invalid label");
}

function _q3(val: CardValue): CardValue {
    switch (val) {
        case CardValue.ACE:
            return CardValue.TWO;
        case CardValue.TWO:
            return CardValue.THREE;
        case CardValue.THREE:
            return CardValue.FOUR;
        case CardValue.FOUR:
            return CardValue.FIVE;
        case CardValue.FIVE:
            return CardValue.SIX;
        case CardValue.SIX:
            return CardValue.SEVEN;
        case CardValue.SEVEN:
            return CardValue.EIGHT;
        case CardValue.EIGHT:
            return CardValue.NINE;
        case CardValue.NINE:
            return CardValue.TEN;
        case CardValue.TEN:
            return CardValue.JACK;
        case CardValue.JACK:
            return CardValue.QUEEN;
        case CardValue.QUEEN:
            return CardValue.KING;
        case CardValue.KING:
            return CardValue.ACE;
    }
}

function _ses(suit: Suit): string {
    switch (suit) {
        case Suit.CLUB:
            return "\u2663";
        case Suit.DIAMOND:
            return "\u2666";
        case Suit.HEART:
            return "\u2665";
        case Suit.SPADE:
            return "\u2660";
    }
}

function _sst(suit: Suit): string {
    switch (suit) {
        case Suit.CLUB:
            return "C";
        case Suit.DIAMOND:
            return "D";
        case Suit.HEART:
            return "H";
        case Suit.SPADE:
            return "S";
    }
}

function _ds(_od: OriginDeck): string {
    return _od.toString();
}

function _sf(label: string): Suit {
    switch (label) {
        case "C":
            return Suit.CLUB;
        case "D":
            return Suit.DIAMOND;
        case "H":
            return Suit.HEART;
        case "S":
            return Suit.SPADE;
    }
    throw new Error("Invalid Suit label");
}

function card_color(suit: Suit): CardColor {
    switch (suit) {
        case Suit.CLUB:
        case Suit.SPADE:
            return CardColor.BLACK;
        case Suit.DIAMOND:
        case Suit.HEART:
            return CardColor.RED;
    }
}

function _ccs(color: CardColor): string {
    return color == CardColor.RED ? "red" : "black";
}

const _a1 = [Suit.HEART, Suit.SPADE, Suit.DIAMOND, Suit.CLUB];

const _a2 = [
    CardValue.ACE,
    CardValue.TWO,
    CardValue.THREE,
    CardValue.FOUR,
    CardValue.FIVE,
    CardValue.SIX,
    CardValue.SEVEN,
    CardValue.EIGHT,
    CardValue.NINE,
    CardValue.TEN,
    CardValue.JACK,
    CardValue.QUEEN,
    CardValue.KING,
];

function _q4(
    suit: Suit,
    _hcs: HandCard[],
): HandCard[] {
    const _sc: HandCard[] = [];
    for (const _hc of _hcs) {
        if (_hc.card.suit === suit) {
            _sc.push(_hc);
        }
    }
    _sc.sort(
        (_hc1, _hc2) =>
            _hc1.card.value - _hc2.card.value,
    );
    return _sc;
}

function _q2(): Card[] {
    function _sr(suit: Suit, _od: OriginDeck) {
        return _a2.map(
            (_cv) => new Card(_cv, suit, _od),
        );
    }

    const _ar1 = _a1.map((suit) =>
        _sr(suit, OriginDeck.DECK_ONE),
    );
    const _ar2 = _a1.map((suit) =>
        _sr(suit, OriginDeck.DECK_TWO),
    );

    const _ar = [..._ar1, ..._ar2];

    const _ac = _ar.reduce((acc, lst) => acc.concat(lst));

    return _qw(_ac);
}

class Card {
    suit: Suit;
    value: CardValue;
    color: CardColor;
    _od: OriginDeck;

    constructor(value: CardValue, suit: Suit, _od: OriginDeck) {
        this.value = value;
        this.suit = suit;
        this._od = _od;
        this.color = card_color(suit);
    }

    clone(): Card {
        return new Card(this.value, this.suit, this._od);
    }

    str(): string {
        return _vs(this.value) + _ses(this.suit);
    }

    equals(_oc: Card): boolean {
        return (
            this.value === _oc.value &&
            this.suit === _oc.suit &&
            this._od === _oc._od
        );
    }

    static from(label: string, _od: OriginDeck): Card {
        const value = _vf(label[0]);
        const suit = _sf(label[1]);
        return new Card(value, suit, _od);
    }
}

class HandCard {
    card: Card;
    state: HandCardState;

    constructor(card: Card, state: HandCardState) {
        this.card = card;
        this.state = state;
    }

    clone(): HandCard {
        return new HandCard(this.card, this.state);
    }

    str(): string {
        return this.card.str();
    }
}

class BoardCard {
    card: Card;
    state: BoardCardState;

    constructor(card: Card, state: BoardCardState) {
        this.card = card;
        this.state = state;
    }

    clone(): BoardCard {
        return new BoardCard(this.card, this.state);
    }

    str(): string {
        return this.card.str();
    }

    static aged_from_prior_turn(_bcd: BoardCard): BoardCard {
        return new BoardCard(
            _bcd.card,
            BoardCard.aged_state(_bcd.state),
        );
    }

    static aged_state(state: BoardCardState): BoardCardState {
        switch (state) {
            case BoardCardState.FRESHLY_PLAYED_BY_LAST_PLAYER:
                return BoardCardState.FIRMLY_ON_BOARD;
            case BoardCardState.FRESHLY_PLAYED:
                return BoardCardState.FRESHLY_PLAYED_BY_LAST_PLAYER;
        }

        return state;
    }

    static _pfd(label: string, _od: OriginDeck): BoardCard {
        const value = _vf(label[0]);
        const suit = _sf(label[1]);
        const card = new Card(value, suit, _od);
        TheDeck._pcfd(card);
        return new BoardCard(card, BoardCardState.FIRMLY_ON_BOARD);
    }

    static _fhc(_hc: HandCard): BoardCard {
        return new BoardCard(_hc.card, BoardCardState.FRESHLY_PLAYED);
    }
}

function locs_equal(loc1: BoardLocation, loc2: BoardLocation) {
    return loc1.top === loc2.top && loc1.left === loc2.left;
}

class CardStack {
    _bc: BoardCard[];
    _sty: CardStackType;
    loc: BoardLocation;

    constructor(_bc: BoardCard[], loc: BoardLocation) {
        this._bc = _bc;
        this._sty = this._q9();
        this.loc = loc;
    }

    clone(): CardStack {
        const _bc = this._bc.map((card) => card.clone());
        return new CardStack(_bc, this.loc);
    }

    get_cards(): Card[] {
        return this._bc.map((_bcd) => _bcd.card);
    }

    size(): number {
        return this._bc.length;
    }

    _q9(): CardStackType {
        return _q9(this.get_cards());
    }

    str() {
        return this._bc.map((_bcd) => _bcd.str()).join(",");
    }

    equals(_os: CardStack) {
        return (
            this.str() === _os.str() &&
            locs_equal(this.loc, _os.loc)
        );
    }

    incomplete(): boolean {
        return this._sty === CardStackType.X0;
    }

    problematic(): boolean {
        return (
            this._sty === CardStackType.X1 ||
            this._sty === CardStackType.X2
        );
    }

    split(card_index: number): CardStack[] {
        const _ck = this;
        const _bc = _ck._bc;

        if (_bc.length === 1) {
            throw new Error("unexpected");
        }

        if (card_index + 1 <= _bc.length / 2) {
            return this.left_split(card_index + 1);
        } else {
            return this.right_split(card_index);
        }
    }

    left_split(left_count: number): CardStack[] {
        const _ck = this;
        const _bc = _ck._bc;

        const _lbc = _bc.slice(0, left_count);
        const _rbc = _bc.slice(left_count);

        const left_side_offset = -2;
        const right_side_offset = left_count * (CARD_WIDTH + 6) + 8;

        const left_loc = {
            top: _ck.loc.top - 4,
            left: _ck.loc.left + left_side_offset,
        };

        const right_loc = {
            top: _ck.loc.top,
            left: _ck.loc.left + right_side_offset,
        };

        return [
            new CardStack(_lbc, left_loc),
            new CardStack(_rbc, right_loc),
        ];
    }

    right_split(left_count: number): CardStack[] {
        const _ck = this;
        const _bc = _ck._bc;

        const _lbc = _bc.slice(0, left_count);
        const _rbc = _bc.slice(left_count);

        const left_side_offset = -8;
        const right_side_offset = left_count * (CARD_WIDTH + 6) + 4;

        const left_loc = {
            top: _ck.loc.top,
            left: _ck.loc.left + left_side_offset,
        };

        const right_loc = {
            top: _ck.loc.top - 4,
            left: _ck.loc.left + right_side_offset,
        };

        return [
            new CardStack(_lbc, left_loc),
            new CardStack(_rbc, right_loc),
        ];
    }

    left_merge(_os: CardStack): CardStack | undefined {
        const loc = {
            left: this.loc.left - (CARD_WIDTH + 6) * _os.size(),
            top: this.loc.top,
        };

        return CardStack.maybe_merge(_os, this, loc);
    }

    right_merge(_os: CardStack): CardStack | undefined {
        const loc = {
            left: this.loc.left,
            top: this.loc.top,
        };

        return CardStack.maybe_merge(this, _os, loc);
    }

    static aged_from_prior_turn(_ck: CardStack): CardStack {
        const _bc = _ck._bc;
        const _nbc = _bc.map((_bcd) => {
            return BoardCard.aged_from_prior_turn(_bcd);
        });
        return new CardStack(_nbc, _ck.loc);
    }

    static maybe_merge(
        s1: CardStack,
        s2: CardStack,
        loc: BoardLocation,
    ): CardStack | undefined {
        if (s1.equals(s2)) {
            return undefined;
        }

        const _ns = new CardStack(
            [...s1._bc, ...s2._bc],
            loc,
        );
        if (_ns.problematic()) {
            return undefined;
        }
        return _ns;
    }

    static _pfd(
        shorthand: string,
        _od: OriginDeck,
        loc: BoardLocation,
    ): CardStack {
        const _cl = shorthand.split(",");
        const _bc = _cl.map((label) =>
            BoardCard._pfd(label, _od),
        );
        return new CardStack(_bc, loc);
    }

    static _fhc(_hc: HandCard, loc: BoardLocation): CardStack {
        const _bcd = BoardCard._fhc(_hc);

        return new CardStack([_bcd], loc);
    }
}

let CurrentBoard: Board;

class Board {
    _csk: CardStack[];

    constructor(_csk: CardStack[]) {
        this._csk = _csk;
    }

    clone(): Board {
        return new Board(
            this._csk.map((_ck) => _ck.clone()),
        );
    }

    str(): string {
        const _csk = this._csk;

        if (_csk.length === 0) {
            return "(empty)";
        }

        return _csk.map((_ck) => _ck.str()).join(" | ");
    }

    process_event(_be: BoardEvent): void {
        const { _str, _sta } = _be;

        function need_to_remove(stack: CardStack) {
            for (const remove_stack of _str) {
                if (stack.equals(remove_stack)) {
                    return true;
                }
            }
            return false;
        }

        const _nss = [];

        for (const _ck of this._csk) {
            if (!need_to_remove(_ck)) {
                _nss.push(_ck);
            }
        }

        for (const stack of _sta) {
            _nss.push(stack);
        }

        this._csk = _nss;
    }

    score(): number {
        return Score.for_stacks(this._csk);
    }

    is_clean(): boolean {
        const _csk = this._csk;

        for (const _ck of _csk) {
            if (_ck.incomplete() || _ck.problematic()) {
                return false;
            }
        }

        return true;
    }

    age_cards(): void {
        this._csk = this._csk.map((_ck) => {
            return CardStack.aged_from_prior_turn(_ck);
        });
    }
}

let TheDeck: Deck;

class Deck {
    cards: Card[];

    constructor(cards: Card[]) {
        this.cards = cards;
    }

    clone() {
        return new Deck([...this.cards]);
    }

    str(): string {
        return this.cards.map((card) => card.str()).join(" ");
    }

    size(): number {
        return this.cards.length;
    }

    _tft(cnt: number): Card[] {
        const cards = this.cards;
        const offset = cards.length - cnt;
        const top_cards = cards.splice(offset, cnt);
        return top_cards;
    }

    _pcfd(card: Card): void {
        _q5(this.cards, card);
    }
}

function _q5(cards: Card[], card: Card): void {
    for (let i = 0; i < cards.length; ++i) {
        if (cards[i].equals(card)) {
            cards.splice(i, 1);
            return;
        }
    }

    throw new Error("Card to be removed is not present in the array!");
}

class Hand {
    _hcs: HandCard[];

    constructor() {
        this._hcs = [];
    }

    is_empty() {
        return this._hcs.length === 0;
    }

    add_cards(cards: Card[], state: HandCardState): void {
        for (const card of cards) {
            this._hcs.push(new HandCard(card, state));
        }
    }

    _rcfh(_hc: HandCard): void {
        const _hcs = this._hcs;

        for (let i = 0; i < _hcs.length; ++i) {
            if (_hcs[i].card.equals(_hc.card)) {
                _hcs.splice(i, 1);
                return;
            }
        }

        throw new Error("Card to be removed is not present in the array!");
    }

    reset_state(): void {
        for (const _hc of this._hcs) {
            _hc.state = HandCardState.NORMAL;
        }
    }

    size(): number {
        return this._hcs.length;
    }
}

class PlayerTurn {
    _sbs: number;
    _cpdt: number;
    _ehb: number;
    _vb: number;

    constructor() {
        this._sbs = CurrentBoard.score();
        this._cpdt = 0;
        this._ehb = 0;
        this._vb = 0;
    }

    get_score(): number {
        const _bs = CurrentBoard.score() - this._sbs;
        const _cs = Score._fcp2(
            this._cpdt,
        );

        return (
            _bs +
            _cs +
            this._vb +
            this._ehb
        );
    }

    _rb(_ncp: number): void {
        this._cpdt = _ncp;
    }

    _gncp(): number {
        return this._cpdt;
    }

    emptied_hand(): boolean {
        return this._ehb > 0;
    }

    _gvb(): boolean {
        return this._vb > 0;
    }

    _usam() {
        this._cpdt += 1;
    }

    _useh() {
        this._ehb = 1000;

        if (TheGame._dmv()) {
            this._vb = 500;
        }
    }

    _tr(): CompleteTurnResult {
        if (this._gncp() === 0) {
            return CompleteTurnResult.SUCCESS_BUT_NEEDS_CARDS;
        } else if (this.emptied_hand()) {
            if (this._gvb()) {
                return CompleteTurnResult.SUCCESS_AS_VICTOR;
            } else {
                return CompleteTurnResult.SUCCESS_WITH_HAND_EMPTIED;
            }
        } else {
            return CompleteTurnResult.SUCCESS;
        }
    }
}

let ActivePlayer: Player;

class Player {
    name: string;
    active: boolean;
    show: boolean;
    hand: Hand;
    _nd: number;
    _ts: number;
    _tswts: number;
    _pt?: PlayerTurn;

    constructor(name: string) {
        this.name = name;
        this.active = false;
        this.show = false;
        this._nd = 0;
        this.hand = new Hand();
        this._ts = 0;
        this._tswts = 0;
    }

    _gtsc(): number {
        assert(this._pt !== undefined);
        return this._pt.get_score();
    }

    get_updated_score(): number {
        if (CurrentBoard.is_clean() && this._pt && this.active) {
            this._ts =
                this._tswts + this._gtsc();
        }
        return this._ts;
    }

    start_turn(): void {
        this._tswts = this._ts;
        this.show = true;
        this.active = true;
        this._nd = 0; // only used after end_turn
        this._pt = new PlayerTurn();
    }

    end_turn(): CompleteTurnResult {
        this.hand.reset_state();

        assert(this._pt !== undefined);
        const _tr = this._pt._tr();

        switch (_tr) {
            case CompleteTurnResult.SUCCESS_BUT_NEEDS_CARDS:
                this._tcfd(3);
                break;

            case CompleteTurnResult.SUCCESS_AS_VICTOR:
            case CompleteTurnResult.SUCCESS_WITH_HAND_EMPTIED:
                ActivePlayer._tcfd(5);
                break;
        }

        this.get_updated_score();

        this.active = false;

        return _tr;
    }

    stop_showing() {
        this.show = false;
    }

    release_card(_hc: HandCard) {
        this.hand._rcfh(_hc);

        assert(this._pt !== undefined);
        this._pt._usam();

        if (this.hand.is_empty()) {
            this._pt._useh();
        }
    }

    _tcfd(cnt: number): void {
        const cards = TheDeck._tft(cnt);
        this._nd = cards.length;
        this.hand.add_cards(cards, HandCardState.FRESHLY_DRAWN);
    }

    _cdfnt(): string {
        return pluralize(this._nd, "more card");
    }

    _rb(_ncp: number): void {
        assert(this._pt !== undefined);
        this._pt._rb(_ncp);
    }

    _gncp(): number {
        assert(this._pt !== undefined);
        return this._pt._gncp();
    }
}

function _q6(): Board {
    function stack(row: number, sig: string): CardStack {
        const col = (row * 3 + 1) % 5;
        const loc = { top: 20 + row * 60, left: 40 + col * 30 };
        return CardStack._pfd(sig, OriginDeck.DECK_ONE, loc);
    }

    const stacks = [
        stack(0, "KS,AS,2S,3S"),
        stack(1, "TD,JD,QD,KD"),
        stack(2, "2H,3H,4H"),
        stack(3, "7S,7D,7C"),
        stack(4, "AC,AD,AH"),
        stack(5, "2C,3D,4C,5H,6S,7H"),
    ];

    return new Board(stacks);
}

class ScoreSingleton {
    _stv(_sty: CardStackType): number {
        switch (_sty) {
            case CardStackType.X4:
                return 100;
            case CardStackType.X3:
                return 60;
            case CardStackType.X5:
                return 50;
            default:
                return 0;
        }
    }

    for_stack(stack: CardStack): number {
        return (stack.size() - 2) * this._stv(stack._sty);
    }

    for_stacks(stacks: CardStack[]): number {
        let score = 0;

        for (const stack of stacks) {
            score += this.for_stack(stack);
        }

        return score;
    }

    _fcp2(num: number) {
        if (num === 0) return 0;
        const _apb = 200;
        const _ppfpc = 100 * num * num;
        return _apb + _ppfpc;
    }
}

let Score = new ScoreSingleton();

let PlayerGroup: PlayerGroupSingleton;

class PlayerGroupSingleton {
    players: Player[];
    current_player_index: number;

    constructor(player_names: string[]) {
        this.players = player_names.map((name) => new Player(name));

        this._dc();
        this.current_player_index = 0;
        ActivePlayer = this.players[0];
    }

    get_player_names(): string[] {
        return this.players.map((player) => player.name);
    }

    _dc() {
        for (const player of this.players) {
            const cards = TheDeck._tft(15);
            player.hand.add_cards(cards, HandCardState.NORMAL);
        }
    }

    _at(): void {
        ActivePlayer.stop_showing();
        this.current_player_index =
            (this.current_player_index + 1) % this.players.length;

        ActivePlayer = this.players[this.current_player_index];
        ActivePlayer.start_turn();
    }
}

let TheGame: Game;

class Game {
    snapshot?: {
        _ncp: number;
        _hcs: HandCard[];
        board: Board;
        _ges: GameEvent[];
    };
    _hva: boolean;

    constructor() {
        TheDeck = new Deck(_q2());

        CurrentBoard = _q6();

        GameEventTracker = new GameEventTrackerSingleton();

        PlayerGroup = new PlayerGroupSingleton(["Susan", "Lyn"]);
        ActivePlayer.start_turn();

        this._hva = false;

        this._us();
    }

    _dmv(): boolean {
        if (this._hva) {
            return false;
        }

        this._hva = true;
        return true;
    }

    _us(): void {
        this.snapshot = {
            _ncp: ActivePlayer._gncp(),
            _hcs: ActivePlayer.hand._hcs.map((_hc) =>
                _hc.clone(),
            ),
            board: CurrentBoard.clone(),
            _ges: [...GameEventTracker._ges],
        };
    }

    _mus() {
        if (CurrentBoard.is_clean()) {
            this._us();
        }
    }

    _rmlcs(): void {
        const snapshot = this.snapshot;
        assert(snapshot !== undefined);
        ActivePlayer._rb(snapshot._ncp);
        ActivePlayer.hand._hcs = snapshot._hcs;
        CurrentBoard = snapshot.board;
        GameEventTracker._ges = snapshot._ges;

        this._us();
    }

    _atnp(): void {
        GameEventTracker.push_event(new GameEvent(GameEventType.ADVANCE_TURN));
        CurrentBoard.age_cards();
        PlayerGroup._at();
    }

    _mct(): CompleteTurnResult {
        GameEventTracker.push_event(
            new GameEvent(GameEventType.MAYBE_COMPLETE_TURN),
        );

        if (!CurrentBoard.is_clean()) return CompleteTurnResult.FAILURE;

        const _tr = ActivePlayer.end_turn();
        return _tr;
    }

    _ppa(_pa: PlayerAction): void {
        const _ge = new GameEvent(
            GameEventType.PLAYER_ACTION,
            _pa,
        );
        GameEventTracker.push_event(_ge);

        CurrentBoard.process_event(_pa._be);

        for (const _hc of _pa._hctr) {
            ActivePlayer.release_card(_hc);
        }

        this._mus();
    }
}

class PlayerAction {
    _be: BoardEvent;
    _hctr: HandCard[];

    constructor(info: {
        _be: BoardEvent;
        _hctr: HandCard[];
    }) {
        this._be = info._be;
        this._hctr = info._hctr;
    }

    static _ba(_be: BoardEvent): PlayerAction {
        return new PlayerAction({
            _be,
            _hctr: [],
        });
    }

    static _hca(info: {
        _be: BoardEvent;
        _hctr: HandCard[];
    }) {
        const { _be, _hctr } = info;

        return new PlayerAction({
            _be,
            _hctr,
        });
    }
}

let GameEventTracker: GameEventTrackerSingleton;

class GameEventTrackerSingleton {
    replay_in_progress: boolean;
    _ges: GameEvent[];
    orig_deck: Deck;
    orig_board: Board;

    constructor() {
        this.replay_in_progress = false;
        this._ges = [];
        this.orig_deck = TheDeck.clone();
        this.orig_board = CurrentBoard.clone();
    }

    push_event(_ge: GameEvent) {
        if (!this.replay_in_progress) {
            this._ges.push(_ge);
        }
    }

    replay(): void {
        const self = this;

        StatusBar.scold("REPLAY RUNNING! Just watch, don't touch, please.");

        function show(): void {
            PlayerArea.populate();
            BoardArea.populate();
        }

        const interval = 100;

        const _ges = this._ges;

        this.replay_in_progress = true;

        const player_names = PlayerGroup.get_player_names();

        TheDeck = this.orig_deck.clone();
        CurrentBoard = this.orig_board.clone();
        PlayerGroup = new PlayerGroupSingleton(player_names);
        show();
        ActivePlayer.start_turn();
        setTimeout(show, interval);

        let i = 0;

        function step() {
            if (i >= _ges.length) {
                self.replay_in_progress = false;
                show();
                StatusBar.celebrate("REPLAY FINISHED! You may resume playing.");
                return;
            }

            const _ge = _ges[i];

            switch (_ge.type) {
                case GameEventType.PLAYER_ACTION:
                    TheGame._ppa(_ge._pa!);
                    break;

                case GameEventType.MAYBE_COMPLETE_TURN:
                    TheGame._mct();
                    break;

                case GameEventType.ADVANCE_TURN:
                    TheGame._atnp();
                    break;
            }
            show();
            i += 1;

            setTimeout(step, interval);
        }

        setTimeout(step, interval);
    }
}

class GameEvent {
    type: GameEventType;
    _pa?: PlayerAction;

    constructor(type: GameEventType, _pa?: PlayerAction) {
        this.type = type;
        this._pa = _pa;
    }
}

function _q0(cards: Card[]): boolean {
    function any_dup_card(card: Card, rest: Card[]): boolean {
        if (rest.length === 0) {
            return false;
        }
        if (_q7(card, rest[0])) {
            return true;
        }
        return any_dup_card(card, rest.slice(1));
    }

    if (cards.length <= 1) {
        return false;
    }

    return (
        any_dup_card(cards[0], cards.slice(1)) ||
        _q0(cards.slice(1))
    );
}

function _q1(
    cards: Card[],
    _sty: CardStackType,
): boolean {
    if (cards.length <= 1) {
        return true;
    }

    if (_q8(cards[0], cards[1]) !== _sty) {
        return false;
    }

    return _q1(cards.slice(1), _sty);
}

function _qw(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function pluralize(count: number, noun: string) {
    const s = count === 1 ? "" : "s";
    return `${count} ${noun}${s}`;
}

function css_color(card_color: CardColor): string {
    return card_color == CardColor.RED ? "red" : "black";
}

const CARD_WIDTH = 27;

function set_common_card_styles(node: HTMLElement): void {
    node.style.display = "inline-block";
    node.style.height = "40px";
    node.style.padding = "1px";
    node.style.userSelect = "none";
    node.style.textAlign = "center";
    node.style.verticalAlign = "center";
    node.style.fontSize = "17px";
}

function render_card_char(c: string): HTMLElement {
    const div = document.createElement("div");
    div.style.display = "block";
    div.style.userSelect = "none";
    div.innerText = c;
    return div;
}

function render_playing_card(card: Card): HTMLElement {
    const div = document.createElement("div");
    const v_node = render_card_char(_vs(card.value));
    const s_node = render_card_char(_ses(card.suit));
    div.append(v_node);
    div.append(s_node);

    div.style.color = css_color(card.color);
    div.style.backgroundColor = "white";
    div.style.border = "1px blue solid";
    div.style.width = pixels(CARD_WIDTH);

    set_common_card_styles(div);

    return div;
}

function render_wing(): HTMLElement {
    const div = document.createElement("div");
    div.style.backgroundColor = "transparent";

    const v_node = render_card_char("+");
    const s_node = render_card_char("+");
    v_node.style.color = "transparent";
    s_node.style.color = "transparent";

    div.append(v_node);
    div.append(s_node);
    div.style.width = "0px";

    set_common_card_styles(div);

    return div;
}

function _rhcr(card_spans: HTMLElement[]): HTMLElement {
    const div = document.createElement("div");
    div.style.paddingBottom = "10px";
    for (const card_span of card_spans) {
        div.append(card_span);
    }
    return div;
}

function _rck(
    left_wing: HTMLElement,
    card_spans: HTMLElement[],
    right_wing: HTMLElement,
): HTMLElement {
    const div = document.createElement("div");
    div.style.userSelect = "none";

    div.append(left_wing);
    for (const card_span of card_spans) {
        div.append(card_span);
    }
    div.append(right_wing);

    return div;
}

function render_player_advice(): HTMLElement {
    const div = document.createElement("div");
    div.innerText = `
        Play as both players to maximize the fun!`;
    return div;
}

function render_deck_empty(): HTMLElement {
    const div = document.createElement("div");

    div.style.maxWidth = "300px";

    const p1 = document.createElement("p");
    p1.innerText = `No more items remaining!`;
    p1.style.fontWeight = "bold";

    const p2 = document.createElement("p");
    p2.innerText = `You can keep trying to score even with empty hands\
        by organizing the board.  Or just reload the browser to start\
        a new game.`;

    div.append(p1);
    div.append(p2);
    return div;
}

function render_deck_size(): HTMLElement {
    const div = document.createElement("div");
    const cards = pluralize(TheDeck.size(), "more card");
    div.innerText = `
        The deck has ${cards}.`;
    return div;
}

function render_board_heading(): HTMLElement {
    const heading = document.createElement("div");
    heading.innerText = "Board";
    heading.style.color = heading_color();
    heading.style.fontWeight = "bold";
    heading.style.fontSize = "19px";
    heading.style.marginTop = "20px";
    heading.style.color = heading_color();
    return heading;
}

function style_player_name(name: HTMLElement): void {
    name.style.fontWeight = "bold";
    name.style.fontSize = "19px";
    name.style.marginTop = "20";
    name.style.marginBottom = "5px";
    name.style.color = heading_color();
}

function render_hand_advice(): HTMLElement {
    const div = document.createElement("div");
    div.innerText = "Drag individual cards to the board.";
    div.style.fontSize = "12px";
    div.style.marginBottom = "3px";
    return div;
}

function render_board(): HTMLElement {
    const div = document.createElement("div");
    div.style.backgroundColor = "khaki";
    div.style.border = "1px solid #000080";
    div.style.borderRadius = "15px";
    div.style.position = "relative";
    div.style.height = "600px";
    div.style.marginTop = "8px";
    return div;
}

function render_board_advice(): HTMLElement {
    const div = document.createElement("div");
    div.innerText =
        "Drag piles to move them or merge them. Click on piles to break them up.";
    div.style.fontSize = "12px";
    div.style.marginTop = "1px";
    return div;
}

function render_complete_turn_button(): HTMLElement {
    const button = document.createElement("button");
    button.classList.add("button", "complete-turn-button");
    button.style.backgroundColor = button_color();
    button.style.color = "white";
    button.style.marginRight = "5px";
    button.style.cursor = "pointer";
    button.innerText = "Complete turn";
    return button;
}

function render_replay_button(): HTMLElement {
    const button = document.createElement("button");
    button.classList.add("button", "replay-button");
    button.style.backgroundColor = "green";
    button.style.color = "white";
    button.innerText = "Instant replay (entire game)";
    button.style.position = "absolute";
    button.style.top = "0";
    button.style.right = "0";
    button.style.cursor = "pointer";
    return button;
}

function render_undo_button(): HTMLElement {
    const button = document.createElement("button");
    button.classList.add("button", "undo-button");
    button.style.backgroundColor = button_color();
    button.style.color = "white";
    button.innerText = "Undo mistakes";
    button.style.position = "absolute";
    button.style.top = "0";
    button.style.right = "0";
    button.style.cursor = "pointer";
    return button;
}

function heading_color() {
    return button_color();
}

function button_color() {
    return "#000080";
}

type ClickHandler = (e: MouseEvent) => void;

function opponent_card_color(): string {
    return "lavender";
}

function new_card_color(): string {
    return "violet";
}

class PhysicalHandCard {
    _hc: HandCard;
    card: Card;
    card_span: HTMLElement;

    constructor(_hc: HandCard) {
        this._hc = _hc;
        this.card = _hc.card;
        this.card_span = render_playing_card(this.card);
        this.card_span.style.margin = "3px";
        this.card_span.style.cursor = "grab";
        this.allow_dragging();
        this.update_state_styles();
    }

    dom() {
        return this.card_span;
    }

    get_width() {
        return this.card_span.clientWidth;
    }

    allow_dragging() {
        const self = this;
        const div = this.card_span;
        const _hc = this._hc;

        DragDropHelper.enable_drag({
            div,
            handle_dragstart(): void {
                StatusBar.inform("Drag to the board.");
                PhysicalBoard.display_mergeable_stacks_for_card(_hc);
            },
            handle_ordinary_move(): void {
                const loc = loc_on_board(div);
                const _ns = CardStack._fhc(_hc, loc);
                const _pa = PlayerAction._hca({
                    _be: {
                        _str: [],
                        _sta: [_ns],
                    },
                    _hctr: [_hc],
                });
                EventManager._phob(_pa);
            },
        });
    }

    update_state_styles(): void {
        const span = this.card_span;

        if (this._hc.state === HandCardState.FRESHLY_DRAWN) {
            span.style.backgroundColor = new_card_color();
        } else {
            span.style.backgroundColor = "white";
        }
    }
}

class PhysicalBoardCard {
    _bcd: BoardCard;
    card_span: HTMLElement;

    constructor(_ck: CardStack, card_index: number) {
        const _bcd = _ck._bc[card_index];
        const card_span = render_playing_card(_bcd.card);

        this._bcd = _bcd;
        this.card_span = card_span;
        this.update_state_styles();

        DragDropHelper.accept_click({
            div: card_span,
            on_click() {
                if (_ck.size() === 1) {
                    StatusBar.scold(
                        "Clicking here does nothing. Maybe you want to drag it instead?",
                    );
                    return;
                }
                const _sta = _ck.split(card_index);
                const _pa = PlayerAction._ba({
                    _str: [_ck],
                    _sta,
                });
                EventManager.split_stack(_pa);
            },
        });
    }

    dom(): HTMLElement {
        return this.card_span;
    }

    update_state_styles(): void {
        const span = this.card_span;
        const state = this._bcd.state;

        if (state === BoardCardState.FRESHLY_PLAYED) {
            span.style.backgroundColor = new_card_color();
        } else if (state === BoardCardState.FRESHLY_PLAYED_BY_LAST_PLAYER) {
            span.style.backgroundColor = opponent_card_color();
        } else {
            span.style.backgroundColor = "white";
        }
    }
}

function pixels(num: number): string {
    return `${num}px`;
}

class PhysicalCardStack {
    stack: CardStack;
    div: HTMLElement;
    left_wing: HTMLElement;
    right_wing: HTMLElement;

    constructor(stack: CardStack) {
        this.stack = stack;

        const card_spans = [];

        for (let i = 0; i < stack._bc.length; ++i) {
            const _pbcd = new PhysicalBoardCard(stack, i);
            const card_span = _pbcd.dom();
            if (i !== 0) {
                card_span.style.marginLeft = "2px";
            }
            card_spans.push(card_span);
        }

        const left_wing = render_wing();
        const right_wing = render_wing();

        const div = _rck(left_wing, card_spans, right_wing);
        div.style.top = pixels(stack.loc.top);
        div.style.left = pixels(stack.loc.left);
        div.style.position = "absolute";

        if (this.stack.incomplete()) {
            div.style.border = "1px gray solid";
            div.style.backgroundColor = "gray";
        }

        this.div = div;
        this.left_wing = left_wing;
        this.right_wing = right_wing;
        this.allow_dragging();
    }

    dom(): HTMLElement {
        return this.div;
    }

    style_as_mergeable(wing_div: HTMLElement): void {
        this.div.style.backgroundColor = "hsl(105, 72.70%, 87.10%)";
        wing_div.style.backgroundColor = "hsl(105, 72.70%, 87.10%)";
        wing_div.style.width = pixels(CARD_WIDTH);
    }

    style_for_hover(wing_div: HTMLElement): void {
        this.div.style.backgroundColor = "cyan";
        wing_div.style.backgroundColor = "cyan";
    }

    _mplhm(_hc: HandCard): void {
        const loc = { top: -1, left: -1 };
        const _os = CardStack._fhc(_hc, loc);
        const _ns = this.stack.left_merge(_os);

        if (_ns === undefined) {
            return;
        }

        const _pa = PlayerAction._hca({
            _be: {
                _str: [this.stack],
                _sta: [_ns],
            },
            _hctr: [_hc],
        });

        this.prep_left_merge(_pa);
    }

    _mprhm(_hc: HandCard): void {
        const loc = { top: -1, left: -1 };
        const _os = CardStack._fhc(_hc, loc);
        const _ns = this.stack.right_merge(_os);

        if (_ns === undefined) {
            return;
        }

        const _pa = PlayerAction._hca({
            _be: {
                _str: [this.stack],
                _sta: [_ns],
            },
            _hctr: [_hc],
        });

        this.prep_right_merge(_pa);
    }

    maybe_prep_left_stack_merge(_os: CardStack): void {
        const _ns = this.stack.left_merge(_os);

        if (_ns === undefined) {
            return;
        }

        const _pa = PlayerAction._ba({
            _str: [this.stack, _os],
            _sta: [_ns],
        });

        this.prep_left_merge(_pa);
    }

    maybe_prep_right_stack_merge(_os: CardStack): void {
        const _ns = this.stack.right_merge(_os);

        if (_ns === undefined) {
            return;
        }

        const _pa = PlayerAction._ba({
            _str: [this.stack, _os],
            _sta: [_ns],
        });

        this.prep_right_merge(_pa);
    }

    prep_left_merge(_pa: PlayerAction): void {
        const self = this;
        const wing_div = this.left_wing;

        this.div.style.left = pixels(this.stack.loc.left - CARD_WIDTH);
        self.style_as_mergeable(wing_div);

        DragDropHelper.accept_drop({
            div: wing_div,
            on_over() {
                self.style_for_hover(wing_div);
            },
            on_leave() {
                self.style_as_mergeable(wing_div);
            },
            on_drop() {
                EventManager.process_merge(_pa);
            },
        });
    }

    prep_right_merge(_pa: PlayerAction): void {
        const self = this;
        const wing_div = this.right_wing;

        self.style_as_mergeable(wing_div);

        DragDropHelper.accept_drop({
            div: wing_div,
            on_over() {
                self.style_for_hover(wing_div);
            },
            on_leave() {
                self.style_as_mergeable(wing_div);
            },
            on_drop() {
                EventManager.process_merge(_pa);
            },
        });
    }

    allow_dragging() {
        const div = this.div;
        const _ck = this.stack;

        DragDropHelper.enable_drag({
            div,
            handle_dragstart(): void {
                StatusBar.inform(
                    "Drag to the edge of a stack or any empty space.",
                );
                PhysicalBoard.display_mergeable_stacks_for(_ck);
            },
            handle_ordinary_move() {
                // We now make a very similar model stack with
                // a new location rather than mutating the stack.
                const loc = {
                    left: parseFloat(div.style.left),
                    top: parseFloat(div.style.top),
                };
                const _ns = new CardStack(_ck._bc, loc);
                const _pa = PlayerAction._ba({
                    _str: [_ck],
                    _sta: [_ns],
                });
                EventManager.move_stack(_pa);
            },
        });
    }
}

let PhysicalBoard: PhysicalBoardSingleton;

class PhysicalBoardSingleton {
    div: HTMLElement;
    _pcsk: PhysicalCardStack[];

    constructor() {
        this.div = render_board();

        this._pcsk = CurrentBoard._csk.map(
            (_ck) => {
                return new PhysicalCardStack(_ck);
            },
        );

        for (const _pck of this._pcsk) {
            this.div.append(_pck.dom());
        }
    }

    display_mergeable_stacks_for(_ck: CardStack): void {
        for (const _pck of this._pcsk) {
            _pck.maybe_prep_left_stack_merge(_ck);
            _pck.maybe_prep_right_stack_merge(_ck);
        }
    }

    display_mergeable_stacks_for_card(_hc: HandCard): void {
        for (const _pck of this._pcsk) {
            _pck._mplhm(_hc);
            _pck._mprhm(_hc);
        }
    }

    dom() {
        return this.div;
    }
}

function row_of_cards_in_hand(_hcs: HandCard[]): HTMLElement {
    const card_spans = [];

    for (const _hc of _hcs) {
        const _phc = new PhysicalHandCard(_hc);
        const span = _phc.dom();
        card_spans.push(span);
    }

    return _rhcr(card_spans);
}

class PhysicalHand {
    hand: Hand;
    div: HTMLElement;

    constructor(hand: Hand) {
        this.hand = hand;
        this.div = this.make_div();
    }

    make_div(): HTMLElement {
        const div = document.createElement("div");
        div.style.marginTop = "10px";
        return div;
    }

    dom(): HTMLElement {
        this.populate();
        return this.div;
    }

    populate(): void {
        const div = this.div;
        const _hcs = this.hand._hcs;
        div.innerHTML = "";

        for (const suit of _a1) {
            const _sc = _q4(suit, _hcs);

            if (_sc.length > 0) {
                const row = row_of_cards_in_hand(_sc);
                div.append(row);
            }
        }
    }
}

class PhysicalPlayer {
    player: Player;
    physical_hand: PhysicalHand;
    complete_turn_button: CompleteTurnButton;
    div: HTMLElement;

    constructor(player: Player) {
        this.player = player;
        this.physical_hand = new PhysicalHand(player.hand);
        this.complete_turn_button = new CompleteTurnButton();
        this.div = document.createElement("div");
        this.div.style.minWidth = "250px";
        this.div.style.paddingBottom = "15px";
        this.div.style.borderBottom = "1px #000080 solid";
    }

    dom(): HTMLElement {
        return this.div;
    }

    score(): HTMLElement {
        const div = document.createElement("div");

        const score = this.player.get_updated_score();

        div.innerText = `Score: ${score}`;
        div.style.color = "maroon";
        div.style.marginBottom = "4px";
        return div;
    }

    card_count(): HTMLElement {
        const div = document.createElement("div");

        const count = this.player.hand.size();

        div.innerText = `${count} cards`;
        return div;
    }

    populate() {
        const player = this.player;
        const div = this.div;
        div.innerHTML = "";

        const name = editable_text(player.name, (player_name) => {
            player.name = player_name;
        });
        const name_div = name.dom();
        style_player_name(name_div);

        div.append(name_div);
        div.append(this.score());

        if (this.player.show) {
            div.append(this.physical_hand.dom());
            if (this.player.active) {
                div.append(render_hand_advice());
                div.append(this.complete_turn_button.dom());
            }
        } else {
            div.append(this.card_count());
        }
    }

    release_card(_hc: HandCard) {
        this.player.release_card(_hc);
        this.physical_hand.populate();
    }
}

let PlayerArea: PlayerAreaSingleton;

class PlayerAreaSingleton {
    div: HTMLElement;
    physical_players?: PhysicalPlayer[];

    constructor(player_area: HTMLElement) {
        this.div = player_area;
    }

    get_physical_hand_for_player(player_index: number): PhysicalHand {
        return this.physical_players![player_index].physical_hand;
    }

    populate(): void {
        const div = this.div;

        this.physical_players = PlayerGroup.players.map(
            (player) => new PhysicalPlayer(player),
        );

        div.innerHTML = "";
        for (const physical_player of this.physical_players) {
            physical_player.populate();
            div.append(physical_player.dom());
        }
        if (TheDeck.size() === 0) {
            div.append(render_deck_empty());
        } else {
            div.append(render_deck_size());
        }
        div.append(render_player_advice());
    }
}

let BoardArea: BoardAreaSingleton;

class BoardAreaSingleton {
    div: HTMLElement;

    constructor(board_area: HTMLElement) {
        this.div = board_area;
        this.div.style.position = "relative";
    }

    dom(): HTMLElement {
        return this.div;
    }

    populate(): void {
        const div = this.div;

        div.innerHTML = "";

        PhysicalBoard = new PhysicalBoardSingleton();

        div.append(render_board_heading());
        div.append(render_board_advice());

        if (!GameEventTracker.replay_in_progress) {
            if (CurrentBoard.is_clean()) {
                div.append(new ReplayButton().dom());
            } else {
                div.append(new UndoButton().dom());
            }
        }

        div.append(PhysicalBoard.dom());
    }
}

class PhysicalGame {
    constructor(info: { player_area: HTMLElement; board_area: HTMLElement }) {
        const { player_area, board_area } = info;

        TheGame = new Game();
        EventManager = new EventManagerSingleton();
        PlayerArea = new PlayerAreaSingleton(player_area);
        BoardArea = new BoardAreaSingleton(board_area);
        BoardArea.populate();
        PlayerArea.populate();
        StatusBar.inform(
            "Begin game. You can drag and drop hand cards or board piles to piles or empty spaces on the board.",
        );
    }

    get_physical_hand(): PhysicalHand {
        const index = PlayerGroup.current_player_index;
        return PlayerArea.get_physical_hand_for_player(index);
    }
}

class CompleteTurnButton {
    button: HTMLElement;

    constructor() {
        const button = render_complete_turn_button();

        button.addEventListener("click", () => {
            EventManager._mct();
        });
        this.button = button;
    }

    dom(): HTMLElement {
        return this.button;
    }
}

class ReplayButton {
    button: HTMLElement;

    constructor() {
        const button = render_replay_button();
        button.addEventListener("click", () => {
            GameEventTracker.replay();
        });
        this.button = button;
    }

    dom(): HTMLElement {
        return this.button;
    }
}

class UndoButton {
    button: HTMLElement;

    constructor() {
        const button = render_undo_button();
        button.addEventListener("click", () => {
            EventManager.undo_mistakes();
        });
        this.button = button;
    }

    dom(): HTMLElement {
        return this.button;
    }
}

let EventManager: EventManagerSingleton;

class EventManagerSingleton {
    _mct(): void {
        const self = this;

        const _tr = TheGame._mct();

        PlayerArea.populate();

        switch (_tr) {
            case CompleteTurnResult.FAILURE:
                SoundEffects.play_purr_sound();
                Popup.show({
                    content: `The board is not clean!\
                        \n\n(nor is my litter box)\
                        \n\nUse the "Undo mistakes" button if you need to.`,
                    confirm_button_text: "Oy vey, ok",
                    type: "warning",
                    admin: Admin.ANGRY_CAT,
                    callback() {},
                });
                return;

            case CompleteTurnResult.SUCCESS_BUT_NEEDS_CARDS: {
                const _tsc = ActivePlayer._gtsc();
                SoundEffects.play_purr_sound();
                const cards = ActivePlayer._cdfnt();
                Popup.show({
                    content: `Sorry you couldn't find a move.\
                        \n\
                        \nI'm going back to my nap!\
                        \n\
                        \nYou scored ${_tsc} points for your turn.\
                        \n\
                        \nWe have dealt you ${cards} for your next turn.`,
                    type: "warning",
                    confirm_button_text: "Ok",
                    admin: Admin.OLIVER,
                    callback() {
                        self._at();
                    },
                });
                break;
            }

            case CompleteTurnResult.SUCCESS_AS_VICTOR: {
                const _tsc = ActivePlayer._gtsc();
                SoundEffects.play_bark_sound();

                const cards = ActivePlayer._cdfnt();
                Popup.show({
                    content: `You are the first person to play all their cards!\
                        \n\
                        \nThat earns you a 1500 point bonus.\
                        \n\
                        \nYou got ${_tsc} points for this turn.\
                        \n\
                        \nWe have dealt your ${cards} for your next turn.\
                        \n\
                        \nKeep winning!`,
                    type: "success",
                    admin: Admin.STEVE,
                    confirm_button_text: "Continue dominating",
                    callback() {
                        self._at();
                    },
                });
                break;
            }

            case CompleteTurnResult.SUCCESS_WITH_HAND_EMPTIED: {
                const _tsc = ActivePlayer._gtsc();
                const cards = ActivePlayer._cdfnt();

                Popup.show({
                    content: `Good job!\
                    \n\
                    \nYour scored ${_tsc} for this turn!!\
                    \n\
                    \nWe gave you a bonus for emptying your hand.\
                    \n\
                    \nWe have dealt you ${cards} for your next turn.`,
                    admin: Admin.STEVE,
                    confirm_button_text: "Back on the road!",
                    callback() {
                        self._at();
                    },
                    type: "success",
                });
                break;
            }

            case CompleteTurnResult.SUCCESS:
                const _tsc = ActivePlayer._gtsc();

                Popup.show({
                    content: `The board is growing!\
                         \n\
                         \nYou receive ${_tsc} points for this turn!`,
                    type: "success",
                    confirm_button_text: "Go to next player",
                    admin: Admin.STEVE,
                    callback() {
                        self._at();
                    },
                });
                break;
        }
    }

    _at() {
        TheGame._atnp();

        TheGame._us();

        DragDropHelper.reset_internal_data_structures();
        PlayerArea.populate();
        BoardArea.populate();

        StatusBar.inform(`${ActivePlayer.name}, you may begin your turn.`);
    }

    undo_mistakes(): void {
        TheGame._rmlcs();
        StatusBar.inform("We restored the game to its last clean state.");
        DragDropHelper.reset_internal_data_structures();
        PlayerArea.populate();
        BoardArea.populate();
    }

    split_stack(_pa: PlayerAction): void {
        TheGame._ppa(_pa);
        StatusBar.scold(
            "Be careful with splitting! Splits only pay off when you get more cards on the board or make prettier piles.",
        );
    }

    _phob(_pa: PlayerAction): void {
        TheGame._ppa(_pa);
        StatusBar.inform("On the board!");
    }

    move_stack(_pa: PlayerAction): void {
        TheGame._ppa(_pa);
        StatusBar.inform("Moved!");
    }

    process_merge(_pa: PlayerAction): void {
        TheGame._ppa(_pa);

        const _ms = _pa._be._sta[0];
        const size = _ms.size();

        if (size >= 3) {
            SoundEffects.play_ding_sound();
            StatusBar.celebrate("Combined!");
        } else {
            StatusBar.scold("Nice, but where's the third card?");
        }

    }
}

class EditableText {
    div: HTMLElement;
    text_div: HTMLElement;
    edit_div?: HTMLElement;
    edit_input?: HTMLInputElement;
    val: string;
    set_callback: (new_val: string) => void;

    constructor(val: string, set_callback: (new_val: string) => void) {
        const self = this;
        this.val = val;
        this.set_callback = set_callback;

        const div = document.createElement("div");
        this.div = div;
        div.style.display = "flex";

        const text_div = document.createElement("div");
        this.text_div = text_div;
        text_div.innerText = val;
        text_div.title = "click to edit";
        text_div.style.userSelect = "none";
        text_div.style.cursor = "pointer";

        text_div.addEventListener("click", () => {
            self.edit_text();
        });

        div.append(text_div);
    }

    dom(): HTMLElement {
        return this.div;
    }

    make_edit_input(): HTMLInputElement {
        const self = this;
        const input = document.createElement("input");

        input.type = "text";
        input.value = self.val;
        input.style.width = "100px";

        return input;
    }

    save_button(): HTMLElement {
        const self = this;

        const button = document.createElement("button");
        button.style.cursor = "pointer";
        button.style.backgroundColor = "green";
        button.style.color = "white";
        button.style.padding = "1px";
        button.style.marginLeft = "3px";
        button.style.fontSize = "10px";
        button.innerText = "save";

        button.addEventListener("click", () => {
            self.maybe_save();
        });

        return button;
    }

    maybe_save(): void {
        const self = this;

        const div = self.div;
        const edit_div = self.edit_div!;
        const edit_input = self.edit_input!;
        const text_div = self.text_div;

        const new_val = edit_input.value;

        if (new_val) {
            self.set_callback(new_val);
            self.val = new_val;
        }

        edit_div.remove();
        div.innerHTML = "";
        text_div.innerText = self.val;
        div.append(text_div);
    }

    edit_text(): void {
        const self = this;
        const div = this.div;

        const edit_div = document.createElement("document");
        edit_div.style.display = "flex";

        const edit_input = self.make_edit_input();

        const save_button = self.save_button();

        edit_div.append(edit_input);
        div.innerHTML = "";
        div.append(edit_div);
        div.append(save_button);

        edit_input.focus();
        edit_input.select();

        this.edit_input = edit_input;
        this.edit_div = edit_div;
    }
}

function editable_text(val: string, set_callback: (new_val: string) => void) {
    const widget = new EditableText(val, set_callback);

    return {
        dom() {
            return widget.dom();
        },
    };
}

type PopupType = "warning" | "success" | "info";

enum Admin {
    STEVE = "Steve",
    OLIVER = "Oliver",
    ANGRY_CAT = "Angry Cat",
    CAT_PROFESSOR = "Mr. Professor",
}

type PopupOptions = {
    content: string;
    type: PopupType;
    confirm_button_text: string;
    admin: Admin;
    callback: () => void;
};

class DialogShell {
    popup_element: HTMLDialogElement;

    constructor() {
        this.popup_element = this.create_popup_element();
    }

    create_popup_element() {
        const dialog = document.createElement("dialog");
        const s = dialog.style;
        s.maxWidth = "150vw";
        s.borderRadius = "1rem";
        s.outline = "none";
        s.border = "1px #000080 solid";
        s.display = "flex";
        s.flexDirection = "column";
        s.gap = "0.5rem";
        s.alignItems = "center";
        return dialog;
    }

    invoke_with_custom_html(html: HTMLElement, background_color: string) {
        document.body.append(this.popup_element);
        this.popup_element.style.backgroundColor = background_color;

        // Ensures it is closed by nothing apart from what we define
        this.popup_element.setAttribute("closedby", "none");
        this.popup_element.append(html);
        this.popup_element.showModal();
    }

    finish(): void {
        this.popup_element.close();
        this.popup_element.innerHTML = "";
        this.popup_element.remove();
        this.popup_element.setAttribute("closedby", "any");
    }
}

let Popup: PopupSingleton;

class PopupSingleton {
    dialog_shell: DialogShell;

    constructor() {
        this.dialog_shell = new DialogShell();
    }

    avatar_img(admin: Admin) {
        const img = document.createElement("img");
        img.style.width = "4rem";
        img.style.height = "4rem";
        switch (admin) {
            case Admin.STEVE:
                img.src = "images/steve.png";
                break;
            case Admin.CAT_PROFESSOR:
                img.src = "images/cat_professor.webp";
                break;
            case Admin.ANGRY_CAT:
                img.src = "images/angry_cat.png";
                break;
            case Admin.OLIVER:
                img.src = "images/oliver.png";
                break;
        }
        return img;
    }

    make_button(text: string): HTMLElement {
        const button = document.createElement("button");
        button.style.cursor = "pointer";
        button.style.maxWidth = "fit-content";
        button.style.paddingLeft = "15px";
        button.style.paddingRight = "15px";
        button.style.paddingTop = "5px";
        button.style.paddingBottom = "5px";
        button.style.marginTop = "15px";
        button.style.backgroundColor = "#000080";
        button.style.color = "white";

        button.innerText = text;
        return button;
    }

    admin_name(admin: string): HTMLElement {
        const div = document.createElement("div");
        div.innerText = admin;
        div.style.fontSize = "11px";
        div.style.color = "#000080";

        return div;
    }

    get_background_color(info_type: string): string {
        switch (info_type) {
            case "info":
                return "#ADD8E6";
            case "success":
                return "white";
            case "warning":
                return "#FFFFE0";
        }

        return "transparent";
    }

    show(info: PopupOptions) {
        const self = this;

        // AVATAR in left
        const left = document.createElement("div");
        left.style.marginRight = "30px";

        left.append(this.avatar_img(info.admin));
        left.append(this.admin_name(info.admin));

        // TEXT and BUTTON in right
        const right = document.createElement("div");

        const content_div = document.createElement("pre");
        content_div.innerText = this.clean_multi_string(info.content);
        right.append(content_div);

        const button = this.make_button(info.confirm_button_text);
        button.addEventListener("click", () => self.finish(info));
        right.append(button);

        // PUT THEM ALL TOGETHER

        const flex_div = document.createElement("div");
        flex_div.style.display = "flex";
        flex_div.append(left);
        flex_div.append(right);

        this.dialog_shell.invoke_with_custom_html(
            flex_div,
            this.get_background_color(info.type),
        );
    }

    clean_multi_string(text: string) {
        return text
            .split("\n")
            .map((s) => s.trimEnd())
            .join("\n");
    }

    finish(info: PopupOptions) {
        this.dialog_shell.finish();
        info.callback();
    }
}

function loc_on_board(e1: HTMLElement): BoardLocation {
    const e2 = PhysicalBoard.dom();

    const rect1 = e1.getBoundingClientRect();
    const rect2 = e2.getBoundingClientRect();

    return {
        left: rect1.left - rect2.left,
        top: rect1.top - rect2.top,
    };
}

function inside_board(e1: HTMLElement): boolean {
    const e2 = PhysicalBoard.dom();

    const rect1 = e1.getBoundingClientRect();
    const rect2 = e2.getBoundingClientRect();

    return (
        rect1.left > rect2.left &&
        rect1.right < rect2.right &&
        rect1.top > rect2.top &&
        rect1.bottom < rect2.bottom
    );
}

function overlap(e1: HTMLElement, e2: HTMLElement) {
    const rect1 = e1.getBoundingClientRect();
    const rect2 = e2.getBoundingClientRect();

    const overlap = !(
        rect1.right < rect2.left ||
        rect1.left > rect2.right ||
        rect1.bottom < rect2.top ||
        rect1.top > rect2.bottom
    );

    return overlap;
}

type DropTarget = {
    div: HTMLElement;
    on_over: () => void;
    on_leave: () => void;
    on_drop: () => void;
};

let DragDropHelper: DragDropHelperSingleton;

class DragDropHelperSingleton {
    seq: number;
    drop_targets: Map<string, DropTarget>;
    on_click_callbacks: Map<string, () => void>;

    constructor() {
        this.seq = 0;
        this.drop_targets = new Map();
        this.on_click_callbacks = new Map();
    }

    reset_internal_data_structures(): void {
        this.on_click_callbacks.clear();
        this.drop_targets.clear();
    }

    enable_drag(info: {
        div: HTMLElement;
        handle_dragstart: () => void;
        handle_ordinary_move: () => void;
    }): void {
        const { div, handle_dragstart, handle_ordinary_move } = info;
        const self = this;

        div.draggable = true;
        div.style.userSelect = "";
        div.style.touchAction = "none";

        let dragging = false;
        let drag_started = false;
        let active_click_key: string | undefined;
        let active_target: DropTarget | undefined;
        let orig_x = 0;
        let orig_y = 0;
        let orig_top = 0;
        let orig_left = 0;

        function dist_squared(e: PointerEvent) {
            return (orig_x - e.clientX) ** 2 + (orig_y - e.clientY) ** 2;
        }

        function maybe_get_active_click_key(
            e: PointerEvent,
        ): string | undefined {
            const elements = document.elementsFromPoint(
                e.clientX,
                e.clientY,
            ) as HTMLElement[];

            for (const element of elements) {
                if (element.dataset.click_key) {
                    return element.dataset.click_key;
                }
            }

            return undefined;
        }

        function record_coordinates(e: PointerEvent): void {
            orig_x = e.clientX;
            orig_y = e.clientY;

            orig_left = div.offsetLeft;
            orig_top = div.offsetTop;
        }

        function start_move(e: PointerEvent) {
            div.style.position = "absolute";
            div.style.zIndex = "2";
        }

        function move_div(e: PointerEvent) {
            div.style.left = pixels(orig_left + e.clientX - orig_x);
            div.style.top = pixels(orig_top + e.clientY - orig_y);
        }

        function get_hovered_target(): DropTarget | undefined {
            const elements = document.querySelectorAll(".drop_target") as any;

            for (const element of elements) {
                if (overlap(div, element)) {
                    const drop_key = element.dataset.drop_key;
                    const hovered_target = self.drop_targets.get(drop_key);

                    if (hovered_target !== undefined) {
                        return hovered_target;
                    }
                }
            }
            return undefined;
        }

        div.addEventListener("pointerdown", (e) => {
            e.preventDefault();

            dragging = true;
            active_target = undefined;
            active_click_key = undefined;

            self.drop_targets.clear();

            active_click_key = maybe_get_active_click_key(e);

            div.setPointerCapture(e.pointerId);

            record_coordinates(e);
        });

        div.addEventListener("pointermove", (e) => {
            if (!dragging) return false;

            if (!drag_started) {
                start_move(e);
                div.style.cursor = "grabbing";
                handle_dragstart();
                drag_started = true;
            }

            move_div(e);

            if (dist_squared(e) > 1) {
                active_click_key = undefined;
            }

            const hovered_target = get_hovered_target();

            if (hovered_target !== undefined) {
                if (active_target === undefined) {
                    hovered_target.on_over();
                    active_target = hovered_target;
                    return;
                } else if (hovered_target === active_target) {
                    return;
                } else {
                    active_target.on_leave();
                    hovered_target.on_over();
                    active_target = hovered_target;
                    return;
                }
            }

            if (active_target) {
                active_target.on_leave();
                active_target = undefined;
            }
        });

        function process_pointerup(): void {
            if (active_target) {
                active_target.on_leave();
                active_target = undefined;
            }

            if (active_click_key) {
                const on_click = self.on_click_callbacks.get(active_click_key);
                if (on_click !== undefined) {
                    on_click();
                    return;
                }
            }

            if (!inside_board(div)) {
                StatusBar.scold(
                    "DON'T TOUCH THE CARDS UNLESS YOU ARE GONNA PUT THEM ON THE BOARD!",
                );
                return;
            }

            const hovered_target = get_hovered_target();

            if (hovered_target) {
                hovered_target.on_drop();
            } else {
                handle_ordinary_move();
            }
        }

        div.addEventListener("pointerup", (e) => {
            e.preventDefault();

            if (dist_squared(e) > 1) {
                active_click_key = undefined;
            }

            div.releasePointerCapture(e.pointerId);

            process_pointerup();

            self.reset_internal_data_structures();

            PlayerArea.populate();
            BoardArea.populate();

            dragging = false;
            drag_started = false;
            active_click_key = undefined;
            active_target = undefined;
        });
    }

    new_key() {
        this.seq += 1;
        return `${this.seq}`;
    }

    accept_click(info: { div: HTMLElement; on_click: () => void }): void {
        const { div, on_click } = info;

        div.style.touchAction = "none";
        const key = this.new_key();
        div.dataset.click_key = key;
        this.on_click_callbacks.set(key, on_click);
    }

    accept_drop(drop_target: DropTarget): void {
        const key = this.new_key();
        drop_target.div.classList.add("drop_target");
        drop_target.div.dataset.drop_key = key;
        this.drop_targets.set(key, drop_target);
    }
}

let StatusBar: StatusBarSingleton;

class StatusBarSingleton {
    div: HTMLElement;
    text_div: HTMLElement;

    constructor() {
        this.div = document.createElement("div");
        this.text_div = this.make_text_div();
        this.div.append(this.text_div);
    }

    make_text_div() {
        const text_div = document.createElement("div");
        text_div.style.fontSize = "15px";
        return text_div;
    }

    dom() {
        return this.div;
    }

    scold(text: string) {
        this.text_div.style.color = "red";
        this.text_div.innerText = text;
    }

    celebrate(text: string) {
        this.text_div.style.color = "green";
        this.text_div.innerText = text;
    }

    inform(text: string) {
        this.text_div.style.color = "#31708f";
        this.text_div.innerText = text;
    }
}

class MainGamePage {
    player_area!: HTMLElement;
    board_area!: HTMLElement;

    constructor() {
        const page = document.createElement("div");
        page.style.display = "flex";
        page.style.paddingLeft = "50px";
        page.style.paddingRight = "50px";
        document.body.append(page);

        const div = document.createElement("div");
        div.style.minWidth = "100%";
        div.append(this.make_top_line());
        div.append(this.make_bottom_area());
        page.append(div);

        this.start_game_components();
    }

    make_top_line(): HTMLElement {
        const top = document.createElement("div");
        const top_bar = this.make_top_bar();

        StatusBar = new StatusBarSingleton();

        top.append(top_bar);
        top.append(StatusBar.dom());
        return top;
    }

    make_title_bar(): HTMLElement {
        const title_bar = document.createElement("div");
        title_bar.style.display = "flex";
        title_bar.style.backgroundColor = "#000080";
        title_bar.style.color = "white";
        title_bar.style.justifyContent = "center";
        title_bar.style.width = "100%";

        const title = document.createElement("div");
        title.innerText = "Welcome! Have fun!";
        title.style.fontSize = "18";

        title_bar.append(title);
        return title_bar;
    }

    make_about(): HTMLElement {
        const about = document.createElement("div");
        about.innerText = "About";
        about.style.color = "#000080";
        about.style.userSelect = "none";
        about.style.cursor = "pointer";
        about.style.backgroundColor = "lightgray";
        about.style.marginLeft = "2px";
        about.style.paddingLeft = "2px";
        about.style.paddingRight = "2px";
        about.style.fontSize = "16px";
        about.addEventListener("click", () => {
            Popup.show({
                content:
                    "Authors:\
                    \n\
                    \n    Steve Howell\
                    \n    Apoorva Pendse\
                    \n\
                    \nThis software is completely free for users. Enjoy!",
                type: "info",
                confirm_button_text: "Got it!",
                admin: Admin.STEVE,
                callback() {},
            });
        });
        return about;
    }

    make_top_bar(): HTMLElement {
        const top_bar = document.createElement("div");
        top_bar.style.display = "flex";
        top_bar.style.minWidth = "100%";
        top_bar.style.alignItems = "stretch";

        top_bar.append(this.make_title_bar());
        top_bar.append(this.make_about());
        return top_bar;
    }

    make_bottom_area(): HTMLElement {
        const bottom = document.createElement("div");
        bottom.style.display = "flex";
        bottom.style.alignItems = "stretch";
        bottom.style.minWidth = "100%";
        const left_panel = this.make_left_panel();
        const right_panel = this.make_right_panel();
        bottom.append(left_panel);
        bottom.append(right_panel);
        return bottom;
    }

    make_left_panel(): HTMLElement {
        this.player_area = document.createElement("div");
        this.player_area.style.paddingRight = "20px";
        this.player_area.style.marginRight = "20px";
        this.player_area.style.borderRight = "1px gray solid";

        const left_panel = document.createElement("div");
        left_panel.append(this.player_area);
        return left_panel;
    }

    make_right_panel(): HTMLElement {
        this.board_area = document.createElement("div");
        const right_panel = document.createElement("div");
        right_panel.append(this.board_area);
        right_panel.style.width = "100%";
        return right_panel;
    }

    start_game_components(): void {
        const player_area = this.player_area;
        const board_area = this.board_area;

        const physical_game = new PhysicalGame({
            player_area: player_area,
            board_area: board_area,
        });
    }
}

function test() {
    console.log("replay yo!");
}

test(); // runs in node

class SoundEffectsSingleton {
    purr: HTMLAudioElement;
    bark: HTMLAudioElement;
    ding: HTMLAudioElement;

    constructor() {
        this.ding = document.createElement("audio");
        this.purr = document.createElement("audio");
        this.bark = document.createElement("audio");
        this.ding.src = "ding.mp3";
        this.purr.src = "purr.mp3";
        this.bark.src = "bark.mp3";
    }

    play_ding_sound() {
        this.ding.play();
    }

    play_purr_sound() {
        this.purr.play();
    }

    play_bark_sound() {
        this.bark.play();
    }
}

let SoundEffects: SoundEffectsSingleton;

function gui() {
    document.title = `${_ses(Suit.DIAMOND)} App ${_ses(Suit.HEART)}`;
    DragDropHelper = new DragDropHelperSingleton();
    Popup = new PopupSingleton();
    SoundEffects = new SoundEffectsSingleton();
    new MainGamePage();
}

function assert(
    condition: boolean,
    msg = "Assertion failed",
): asserts condition {
    if (!condition) {
        throw new Error(msg);
    }
}
