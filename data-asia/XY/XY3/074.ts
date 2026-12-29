import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ベロベルト" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "ぐんぐん 伸びる ベロを なんにでも 巻きつける。 うかつに 近寄ると だえきで べとべとに されてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベロリンガ" },

	attacks: [
		{
			name: { ja: "はたきおとす" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "ベロリンチョップ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564129,
				tcgplayer: 603491,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564129 },
		},
	],
	rarity: "Common",
	dexId: [463],
}

export default card
