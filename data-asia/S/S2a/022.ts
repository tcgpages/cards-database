import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "クマシュン" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "体調が いいと 鼻水の 粘り気が 増す。 嫌な 相手に 鼻水を ぺとりと なすりつける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "チョップ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つらら" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570295 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [613],
}

export default card
