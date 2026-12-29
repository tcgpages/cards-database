import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "シャイニーボイス" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。ウラなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "りんしょう" },
			damage: "30×",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "ワザ「りんしょう」を持つ自分のポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567623,
				tcgplayer: 602860,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [648],
}

export default card
