import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ヤドキング" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "すごい ちせいと ひらめきを もっている。 どんなときでも あわてず さわがず のんびりとしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "せんりがん" },
			effect: { ja: "自分の番に1回使える。自分または相手の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669953 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669953 },
		},
	],
	rarity: "Holo Rare",
	dexId: [199],
}

export default card
