import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "お尻から飛ばす くさい 汁の においは 半径２キロに 広がり まわりの ポケモンは いなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えんまく" },
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564350,
				tcgplayer: 603410,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564350 },
		},
	],
	rarity: "Common",
	dexId: [434],
}

export default card
