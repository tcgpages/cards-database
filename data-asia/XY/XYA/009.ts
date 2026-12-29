import { Card } from "../../../interfaces"
import Set from "../XYA"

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
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564289,
				tcgplayer: 605102,
			},
		},
	],
	rarity: "None",
	dexId: [661],
}

export default card
