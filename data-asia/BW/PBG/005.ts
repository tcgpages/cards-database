import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "自分を 守るために まわりの 人や ポケモンに 悪夢を見せるが ダークライに 悪気は ないのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やみにかくれる" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "ダークホール" },
			damage: 90,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567979 },
		},
	],
	rarity: "None",
	dexId: [491],
}

export default card
