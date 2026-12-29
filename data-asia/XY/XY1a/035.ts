import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ワルビル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "数匹で 群れを 作る。 眼球を カバーする 膜が 砂嵐から 目を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "メグロコ" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "やみのキバ" },
			damage: 60,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564525,
				tcgplayer: 603113,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564525,
				tcgplayer: 603113,
			},
		},
	],
	rarity: "Common",
	dexId: [552],
}

export default card
