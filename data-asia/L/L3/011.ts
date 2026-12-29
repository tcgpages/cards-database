import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "かけぬけるとき 4ほんの あしは ほとんど じめんに ふれていない。 それほどに はやく うごけるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "あついこころ" },
			effect: { ja: "このポケモンはこんらんにならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "フレイムサークル" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668795,
				tcgplayer: 608387,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668795 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668795 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668795 },
		},
	],
	rarity: "Holo Rare",
	dexId: [78],
}

export default card
