import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ゴーゴート" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "山岳地帯で 生活する。 ツノを ぶつけ合う 力比べの 勝者が 群れの リーダーだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "メェークル" },

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ウッドホーン" },
			damage: 90,
			cost: ["Grass", "Grass", "Grass"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563391,
				tcgplayer: 604078,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563391 },
		},
	],
	rarity: "Uncommon",
	dexId: [673],
}

export default card
