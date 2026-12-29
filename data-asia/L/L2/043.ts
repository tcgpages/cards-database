import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "ぶきみな とおぼえを きいた ポケモンは ふるえ いちもくさんに じぶんの すに もどる。" },
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },

	attacks: [
		{
			name: { ja: "かじばのいちげき" },
			damage: "20+",
			cost: ["Darkness"],
			effect: { ja: "相手の場に闘ポケモンがいるなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ダークロアー" },
			damage: 50,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手は手札を1枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669045,
				tcgplayer: 608837,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669045 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669045 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669045 },
		},
	],
	rarity: "Holo Rare",
	dexId: [229],
}

export default card
