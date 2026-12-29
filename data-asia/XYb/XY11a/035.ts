import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "トリデプス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "正面からの 攻撃は すべて 跳ね返す。 草や 木の実を 食べる おとなしい 性格。" },
	stage: "Stage1",
	evolveFrom: { ja: "タテトプス" },

	attacks: [
		{
			name: { ja: "カウンターヘッド" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンがワザのダメージを受けたとき、受けたダメージと同じ数ぶんのダメカンを、ワザを使ったポケモンにのせる。" },
		},
		{
			name: { ja: "いかりのとりで" },
			damage: "100+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "ダメカンがのっている自分のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562653,
				tcgplayer: 603209,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562653 },
		},
	],
	rarity: "Uncommon",
	dexId: [411],
}

export default card
