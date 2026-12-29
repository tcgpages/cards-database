import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "だれかに 見られると 尻尾で 地面を 掘って 後ろ向きに 逃げ出すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "へびにらみ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "きずにかみつく" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564536,
				tcgplayer: 603124,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564536,
				tcgplayer: 603124,
			},
		},
	],
	rarity: "Common",
	dexId: [206],
}

export default card
