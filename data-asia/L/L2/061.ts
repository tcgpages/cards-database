import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "あらそいの ない へいわな とちに トゲキッスは おとずれ さまざまな めぐみを わけあたえると いわれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "トゲチック" },

	attacks: [
		{
			name: { ja: "めぐみのつばさ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPをすべて回復する。このポケモンと、ついているすべてのカードを、山札にもどす。そして山札を切る。" },
		},
		{
			name: { ja: "エアカッター" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669063 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669063 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669063 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669063 },
		},
	],
	rarity: "Holo Rare",
	dexId: [468],
}

export default card
