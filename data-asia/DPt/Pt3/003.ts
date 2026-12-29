import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },
	level: 55,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アロマグリーン" },
			effect: { ja: "自分の場の草ポケモン全員は特殊状態にならず、受けている特殊状態はすべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "どたんばかふん" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "自分にダメージカウンターが8個以上のっているなら、相手をどくとやけどとこんらんにする。" },
		},
		{
			name: { ja: "スペシャルリアクト" },
			damage: "40+",
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手が受けている特殊状態の数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+40" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677523,
				tcgplayer: 607411,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677523 },
		},
	],
	rarity: "Holo Rare",
	dexId: [3],
}

export default card
