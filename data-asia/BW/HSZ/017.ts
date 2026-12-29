import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "黒い しっぽを 必死になって 隠すのは しっぽに 秘密がある 証拠だと 勘ぐられている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびだしヘッド" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568905 },
		},
	],
	rarity: "None",
	dexId: [202],
}

export default card
