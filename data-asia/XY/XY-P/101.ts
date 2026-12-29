import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メタグロスEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "じりょくレーザー" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "のぞむなら、自分のベンチポケモンについている鋼エネルギーを1個選び、このポケモンにつけ替えてよい。" },
		},
		{
			name: { ja: "グランドクロス" },
			damage: "50×",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602006,
				cardmarket: 553224,
			},
		},
	],
	rarity: "Promo",
	dexId: [376],
}

export default card
