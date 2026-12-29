import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "６本の 脚で 大人を 抱えて 楽々と 飛ぶ ことが できる。 尻尾の 羽で バランスを とる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ソニックビジョン" },
			effect: { ja: "自分の手札が4枚なら、このポケモンが使うワザに必要なエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "アサルトブーム" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに「ポケモンのどうぐ」がついているなら、70ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562566,
				tcgplayer: 603318,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562566,
				tcgplayer: 603318,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [469],
}

export default card
