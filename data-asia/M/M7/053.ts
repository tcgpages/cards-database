import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "キラーメ" },
	illustrator: "OKUBO",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "洞窟の 天井に はりつく。 毒成分が 詰まった つぼみを 敵に 叩きつけて 身を守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくをとばす" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735218 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [969],
}

export default card
