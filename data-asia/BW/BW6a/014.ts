import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ヒヒダルマ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "激しい 戦いで 傷つくと 岩のように 固まり 黙考して 心を 研ぎ澄ませるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダルマッカ" },

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "カンカンパンチ" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにダメカンがのっているなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568552,
				tcgplayer: 601595,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568552,
				tcgplayer: 601595,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [555],
}

export default card
