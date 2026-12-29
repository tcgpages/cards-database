import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ようきな おんがくを きくと からだじゅうに ちからが みなぎり おどらずには いられなくなるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "あめうけざら" },
			effect: { ja: "ポケモンチェックのたび、このポケモンのダメージカウンターを1個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "しぜんのちから" },
			damage: "60+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "場に自分の「スタジアム」があるなら、20ダメージを追加。場に相手の「スタジアム」があるなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698809,
				tcgplayer: 605934,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698809,
				tcgplayer: 605934,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [272],
}

export default card
