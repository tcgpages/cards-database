import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "バクーダ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "背中の コブの 火山は １０年ごとに 大噴火 するが 激しく 怒っても 噴火する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドンメル" },

	attacks: [
		{
			name: { ja: "ひのつぶて" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。コインを1回投げオモテなら、さらに相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568411,
				tcgplayer: 601660,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568411 },
		},
	],
	rarity: "Uncommon",
	dexId: [323],
}

export default card
