import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "１万年の 寿命を 持つと 言われている。 ふさふさの しっぽは 長生きの シンボルとして人気。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "あわ" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567495 },
		},
	],
	rarity: "None",
	dexId: [8],
}

export default card
