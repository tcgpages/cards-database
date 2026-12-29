import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "大きな はっぱで 空を飛んで こどもたちに 大人気の 首に できる 甘い くだものを 配る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おんがえし" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "自分の手札が6枚になるように、山札を引く。" },
		},
		{
			name: { ja: "エナジープレス" },
			damage: "20+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567517,
				tcgplayer: 602780,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567517,
				tcgplayer: 602780,
			},
		},
	],
	rarity: "Common",
	dexId: [357],
}

export default card
