import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "とくしゅな じばの えいきょうで レアコイルが しんかした。3つの ユニットから じりょくを だす。" },
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },
	level: 48,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "でんじば" },
			effect: { ja: "自分のバトルポケモンに鋼エネルギーがついているなら、そのポケモンのにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルブラスト" },
			damage: "50+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "自分の鋼エネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [462],
}

export default card
