import { Card } from '../../../interfaces'
import Set from '../Crystal Guardians'

const card: Card = {
	name: {
		en: "Double Rainbow Energy",
		fr: "Double Énergie Multicolore",
		de: "Doppel-Regenbogen-Energie"
	},

	illustrator: "Takumi Akabane",
	rarity: "Rare",
	category: "Energy",
	set: Set,
	energyType: "Special",

	effect: {
		en: "Double Rainbow Energy can be attached only to an Evolved Pokémon (excluding Pokémon-ex). While in play, Double Rainbow Energy provides every type of Energy but provides 2 Energy at a time. (Has no effect other than providing Energy.) Damage done to your opponent's Pokémon by the Pokémon Double Rainbow Energy is attached to is reduced by 10 (before applying Weakness and Resistance). When the Pokémon Double Rainbow Energy is attached to is no longer an Evolved Pokémon, discard Double Rainbow Energy.",
		de: "Doppel-Regenbogen-Energie kann nur an ein entwickeltes Pokémon (außer Pokémon-ex) angelegt werden. Während Doppel-Regenbogen-Energie im Spiel ist, zählt sie als jeder beliebige Energietyp, spendet aber zwei Energien auf einmal. (Sie hat keinen Effekt, außer dass sie Energie spendet.) Schaden, der gegnerischen Pokémon durch Angriffe des Pokémon, an dem Doppel-Regenbogen-Energie angelegt ist, zugefügt wird, wird um 10 Schadenspunkte reduziert (bevor Schwäche und Resistenz verrechnet wurden). Handelt es sich bei dem Pokémon, an dem Doppel-Regenbogen-Energie angelegt ist, nicht mehr um ein entwickeltes Pokémon, lege Doppel-Regenbogen-Energie auf deinen Ablagestapel."
	},

	thirdParty: {
		cardmarket: 277169,
		tcgplayer: 84893
	},

	variants: [
		{
			type: "normal"
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			languages: ["en"],
			thirdParty: { tcgplayer: 84893 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "normal",
			stamp: ["akira-miyazaki"],
			languages: ["en"],
			thirdParty: { tcgplayer: 479542 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["akira-miyazaki"]
		},
		{
			type: "normal",
			stamp: ["dylan-lefavour"],
			languages: ["en"],
			thirdParty: { tcgplayer: 479776 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["dylan-lefavour"]
		},
		{
			type: "normal",
			stamp: ["jason-klaczynski"],
			languages: ["en"],
			thirdParty: { tcgplayer: 479777 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["jason-klaczynski"]
		}
	]
}

export default card
