import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ギギギアル" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "赤い コアの ついた ギアを 高速回転させて エネルギーを 急速チャージ するのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギギアル" },

	attacks: [
		{
			name: { ja: "メタルブラスト" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "ロックギア" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "自分の手札が6枚になるように、山札を引く。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569288,
				tcgplayer: 601397,
			},
		},
	],
	rarity: "Rare",
	dexId: [601],
}

export default card
