import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ヤヤコマ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "人懐っこい 性格。 美しい さえずりと 尾羽を 振る 動きで 仲間に 合図を 送る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さきどり" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 564479,
				tcgplayer: 603166,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564479,
				tcgplayer: 603166,
			},
		},
	],
	rarity: "Common",
	dexId: [661],
}

export default card
