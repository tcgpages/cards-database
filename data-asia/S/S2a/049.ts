import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "チョロネコ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "困った 姿を 見るために ひとの ものを 盗みだす。 クスネとは ライバルなのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ツメをたてる" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "ねこだまし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570323 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [509],
}

export default card
