import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "クイタラン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "高温で 燃える 炎の 舌で アイアントの 鋼の 体を 溶かして 中身を いただくのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あついベロ" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが「アイアント」なら、50ダメージを追加。" },
		},
		{
			name: { ja: "ひをふく" },
			damage: "50+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569246,
				tcgplayer: 601388,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [631],
}

export default card
