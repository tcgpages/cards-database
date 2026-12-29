import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ユレイドル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "暖かい 海の 浅瀬に いる。 潮が 引くと 砂浜に 潜った 獲物を 掘り出して 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リリーラ" },

	attacks: [
		{
			name: { ja: "ライフプロージョン" },
			cost: ["Grass"],
			effect: { ja: "このポケモンについているエネルギーの数ぶん、自分の山札から2進化ポケモンを選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "スパイラルドレイン" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567516,
				tcgplayer: 602714,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567516,
				tcgplayer: 602714,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [346],
}

export default card
