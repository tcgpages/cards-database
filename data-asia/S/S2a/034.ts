import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ネマシュ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "頭の 傘は とても 美味しい。 森の ポケモンたちに 食べられるが 一晩で 再生する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キノコのほうし" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "はねまわる" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570307 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [755],
}

export default card
