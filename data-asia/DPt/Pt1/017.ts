import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "おにびさがし" },
			cost: [],
			effect: { ja: "自分の山札の炎エネルギーを2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "もえひろがる" },
			damage: 10,
			cost: ["Fire"],
			effect: { ja: "相手のベンチの草ポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "とびひ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の手札の炎エネルギーを1枚トラッシュ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678599 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678599 },
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
