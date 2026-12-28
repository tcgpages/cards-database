import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ヤヤコマ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "ちいさな お手伝いさんたち。 いつも かわいくしてくれて ありがとう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さえずる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「ヤヤコマ」を2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563145,
				tcgplayer: 605463,
			},
		},
	],
	rarity: "Common",
	dexId: [661],
}

export default card
