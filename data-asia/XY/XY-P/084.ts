import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エルレイドEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "アサルトソード" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにエネルギーがついていないなら、40ダメージを追加。" },
		},
		{
			name: { ja: "じゅうもんじぎり" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「じゅうもんじぎり」が使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601989,
				cardmarket: 553139,
			},
		},
	],
	rarity: "Promo",
	dexId: [475],
}

export default card
