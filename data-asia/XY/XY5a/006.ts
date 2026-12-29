import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "ジャングルを 身軽に 走り回り 腕に 生えた 切れ味 鋭い 葉っぱで 獲物を しとめるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）バリア" },
			effect: { ja: "このポケモンは、相手が使うトレーナーズの効果を受けない。（ポケモンのどうぐ・スタジアムはのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "30+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "パワーポイズン" },
			damage: 120,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個トラッシュし、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563840,
				tcgplayer: 603699,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563840,
				tcgplayer: 603699,
			},
		},
	],
	rarity: "Rare",
	dexId: [254],
}

export default card
