import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ペラップ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ベロは 人間のものに そっくり。 そのため 人間の 話す言葉を 上手に 真似ることが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ニセじょうほう" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員についている「ポケモンのどうぐ」をすべてトラッシュする。" },
		},
		{
			name: { ja: "おんち" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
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
				cardmarket: 567576,
				tcgplayer: 602712,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567576,
				tcgplayer: 602712,
			},
		},
	],
	rarity: "Common",
	dexId: [441],
}

export default card
