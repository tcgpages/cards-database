import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "キモリ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "あしの うらには ちいさな トゲが たくさん ついているので カベや てんじょうを あるくことが できる。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "エナジーボール" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "ワザエネルギーよりも多くエネルギーがついているなら、多いエネルギー×10ダメージを追加。追加できるのはエネルギー2個ぶんまで。" },
		},
		{
			name: { ja: "すいとる" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698595,
				tcgplayer: 606872,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698595,
				tcgplayer: 606872,
			},
		},
	],
	rarity: "Common",
	dexId: [252],
}

export default card
