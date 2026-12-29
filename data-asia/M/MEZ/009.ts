import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "ザルード" },
	illustrator: "Nisota Niso",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "群れを つくり 密林で 暮らす。 とても 攻撃的で 森にすむ ポケモンたちから 恐れられている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どつく" },
			damage: 20,
			cost: ["Darkness"],
		},
		{
			name: { ja: "ひっさつウィップ" },
			damage: "50+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、150ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709136 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [893],
}

export default card
