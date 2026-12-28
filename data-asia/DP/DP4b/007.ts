import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "うでに はえた はっぱは たいぼくも すっぱり きりたおす きれあじ。 みつりんの たたかいでは むてき。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },
	level: 52,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "おいしげる" },
			effect: {
				ja: "自分の草ポケモンについている「草の基本エネルギーカード」はすべて、草エネルギー2個ぶんとしてはたらく。自分の場で、すでに別の「おいしげる」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "50+",
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698597,
				tcgplayer: 606865,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698597,
				tcgplayer: 606865,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [254],
}

export default card
