import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "うちゅうが まだ ない ころに さいしょに うまれた ポケモンと しんわの なかで かたられている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "サイドカウンター" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分のサイドの枚数が、相手のサイドの枚数より多いなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676210 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676210 },
		},
	],
	rarity: "Holo Rare",
	dexId: [493],
}

export default card
