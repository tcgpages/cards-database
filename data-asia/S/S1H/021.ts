import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ポニータ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "瞳を 覗いて 心を 読む。 よこしまな 気持ちを 見つけると たちまち 姿を 消してしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568453 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [77],
}

export default card
