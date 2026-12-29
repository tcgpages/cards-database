import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ゴミ捨て場に いくと ひかりものを 巡って ヤミカラスと 激しく ケンカする 光景が 見られる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐりあてる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札にあるグッズを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "きまぐれタックル" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598452,
				cardmarket: 471509,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [52],
}

export default card
