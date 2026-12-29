import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 35,

	attacks: [
		{
			name: { ja: "そらをとぶ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "めぐみのかじつ" },
			cost: ["Grass", "Grass"],
			effect: { ja: "自分のベンチの草ポケモン1匹から、ダメージカウンターをすべてとる。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678085,
				tcgplayer: 607221,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678085,
				tcgplayer: 607221,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [357],
}

export default card
