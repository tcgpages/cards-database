import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "ハガネール" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "ふかい じめんの したで あっしゅく された からだは ダイヤモンドよりも かたいのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワーク" },

	attacks: [
		{
			name: { ja: "ガードプレス" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "こうてつスイング" },
			damage: "80×",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 669109 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669109,
				tcgplayer: 611118,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "None",
	dexId: [208],
}

export default card
