import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "カゲボウズ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "みつめる" },
			cost: [],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ぱっときえる" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "自分と自分についているすべてのカードを、自分の手札にもどす。（自分のベンチポケモンがいないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678634,
				tcgplayer: 607037,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678634,
				tcgplayer: 607037,
			},
		},
	],
	rarity: "Common",
	dexId: [353],
}

export default card
