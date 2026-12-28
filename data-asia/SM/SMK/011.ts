import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "イワークGX" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 200,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "しめつける" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 150,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "アバランチロックGX" },
			damage: 200,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-100」される。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564785,
				tcgplayer: 596579,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [95],
}

export default card
