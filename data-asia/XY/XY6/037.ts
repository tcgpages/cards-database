import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "トゲチック" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Fairy"],

	description: { ja: "心優しい 人の 前に 幸せを もたらすため 姿を 現すと 言われている。" },
	stage: "Stage1",
	evolveFrom: { ja: "トゲピー" },

	attacks: [
		{
			name: { ja: "たまひろい" },
			cost: ["Fairy"],
			effect: { ja: "自分のトラッシュから基本エネルギーを3枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },
		},
		{
			name: { ja: "ようせいのかぜ" },
			damage: 40,
			cost: ["Fairy", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563646,
				tcgplayer: 603879,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563646,
				tcgplayer: 603879,
			},
		},
	],
	rarity: "Common",
	dexId: [176],
}

export default card
