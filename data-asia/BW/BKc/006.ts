import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "ヨーテリー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "強い 相手にも 勇敢に 立ち向かうが 不利な 戦いを 避ける 知能の 高い ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねとばす" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605008,
				cardmarket: 569835,
			},
		},
	],
	rarity: "None",
	dexId: [506],
}

export default card
