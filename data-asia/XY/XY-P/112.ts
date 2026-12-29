import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "シビシラス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "弱い 電気しか だせないので たくさんの シビシラスで 集まり 強力な 電気を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずしぶき" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602017,
				cardmarket: 553279,
			},
		},
	],
	rarity: "Promo",
	dexId: [602],
}

export default card
