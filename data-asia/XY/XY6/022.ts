import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ボルトロスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "じごくがため" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ボルテージラッシュ" },
			damage: 150,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563631,
				tcgplayer: 603874,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563631,
				tcgplayer: 603874,
			},
		},
	],
	rarity: "Double rare",
	dexId: [642],
}

export default card
