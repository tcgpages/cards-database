import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "グラエナ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "優れた トレーナーの 命令には 絶対に 服従。 大昔に 群れで 行動していた 名残り。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポチエナ" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "やみのキバ" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564011,
				tcgplayer: 603609,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564011 },
		},
	],
	rarity: "Uncommon",
	dexId: [262],
}

export default card
