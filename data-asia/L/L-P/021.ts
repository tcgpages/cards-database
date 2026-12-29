import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "じぶんを まもるために まわりの ひとや ポケモンに あくむをみせるが ダークライに わるぎは ないのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "あんこくのオーラ" },
			effect: { ja: "自分の場に「クレセリア」がいるなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 60,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608560,
				cardmarket: 566097,
			},
		},
	],
	rarity: "Promo",
	dexId: [491],
}

export default card
