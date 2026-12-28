import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "さばくを おうだんする ひとや ポケモンを おそうため ひとびとは あくま として おそれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "スコルピ" },

	attacks: [
		{
			name: { ja: "どくどくのキバ" },
			damage: 40,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。ポケモンチェックのとき、このどくでのせるダメカンの数は2個になる。" },
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668837,
				tcgplayer: 608428,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668837 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668837 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668837 },
		},
	],
	rarity: "Holo Rare",
	dexId: [452],
}

export default card
