import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "チャオブー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "体内の 炎が 燃え上がると 動きの キレと スピードが 増す。 ピンチになると 煙を 吹き出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポカブ" },

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604807,
				cardmarket: 568198,
			},
		},
	],
	rarity: "None",
	dexId: [499],
}

export default card
