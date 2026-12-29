import { Card } from "../../../interfaces"
import Set from "../HXY"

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
			name: { ja: "かまいたち" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564584,
				tcgplayer: 606193,
			},
		},
	],
	rarity: "None",
	dexId: [661],
}

export default card
