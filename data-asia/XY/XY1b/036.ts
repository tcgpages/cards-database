import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "ポケモンで 一番 強力な 催眠術を 使う。 相手を 意のままに 操ってしまうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マーイーカ" },

	attacks: [
		{
			name: { ja: "ブレイントラッシュ" },
			cost: ["Darkness"],
			effect: { ja: "相手はコインを4回投げ、ウラの数ぶん、相手は相手自身の手札を選び、トラッシュする。" },
		},
		{
			name: { ja: "げんかくビーム" },
			damage: 30,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。ウラなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564463,
				tcgplayer: 603178,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564463,
				tcgplayer: 603178,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [687],
}

export default card
