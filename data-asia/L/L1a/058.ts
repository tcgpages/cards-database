import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ホーホー" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "いつも いっぽんあしで たっている。 あしを いれかえる しゅんかんは すばやくて なかなか みられない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669972,
				tcgplayer: 608060,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669972 },
		},
	],
	rarity: "Common",
	dexId: [163],
}

export default card
